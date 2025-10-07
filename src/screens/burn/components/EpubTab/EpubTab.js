import { useState, useEffect, useRef, use } from "react";
import {
  Linking,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";
import { Reader, Themes, useReader } from '@epubjs-react-native/core';
import { useFileSystem } from '@epubjs-react-native/file-system';
import { useNavigation } from "@react-navigation/native";
import {
  CachesDirectoryPath,
  DocumentDirectoryPath,
  copyFile,
  unlink
} from "@dr.pogodin/react-native-fs";

import Button from '../../../../components/Button/Button';
import storageService from '../../../../services/StorageService';
import { theme as appTheme } from '../../../../utils/theme.js';
import { useTranslation } from "../../../../context/LanguageContext";

const THEMES = Object.values(Themes);

function pagePct(loc) {
  if (loc) {
    return `${Math.round(loc.start.percentage * 100)}%`;
  } else {
    return "";
  }
}

const EpubTab = ({ files }) => {
  const ePubFile = files.find((f) => f.type === 'epub');
  const [isFullScreen, setFullScreen] = useState(false);
  const [visibleMenu, setVisibleMenu] = useState(false);
  const [showBookmarkList, setShowBookmarkList] = useState(false);
  const [bookmarks, setBookmarks] = useState([]);
  const [paginationText, setPaginationText] = useState('0%');
  const [selectedText, setSelectedText] = useState('');
  const visibleMenuTimeout = useRef(null);
  const navigation = useNavigation();
  const [savedLocation, setSavedLocation] = useState(null);
  const dblTapTimer = useRef(null);
  const { height, width } = useWindowDimensions();
  const style = StyleSheet.create({
    fullscreen: {
      position: 'absolute',
      top: 0,
      left: 0,
      width: width,
      height: height - 20,
      zIndex: 900, // make sure it's above everything else
      backgroundColor: 'white',
    },
  });
  const {
    getCurrentLocation,
    goNext,
    goPrevious,
    goToLocation,
    theme,
    changeTheme,
    removeSelection,
  } = useReader();
  const translation = useTranslation();

  const fileName = ePubFile.path.substring(
    ePubFile.path.lastIndexOf("/") + 1,
  );
  const fileToShow = `${DocumentDirectoryPath}/${fileName}`;

  useEffect(() => {
    console.debug(`Copying ${ePubFile.path} to ${fileToShow}`);
    storageService.getBookmarks(ePubFile.path).then((loadedBookmarks) => {
      setBookmarks(loadedBookmarks);
    });
    storageService.getCurrentPage(ePubFile.path).then((location) => {
      if (location) {
        console.debug('Last known location:', location);
        setSavedLocation(location);
      } else {
        setSavedLocation(undefined);
      }
    });
    copyFile(ePubFile.path, fileToShow);
    return () => {
      console.debug(`Removing ${fileToShow}`);
      unlink(fileToShow);
    }
  }, []);
  useEffect(() => {
    navigation.setOptions({ headerShown: !isFullScreen });
  }, [isFullScreen]);
  useEffect(() => {
    if (visibleMenu) {
      visibleMenuTimeout.current = setTimeout(
        () => { setVisibleMenu(false); removeSelection(); },
        4000,
      );
    } else {
      setShowBookmarkList(false);
      if (visibleMenuTimeout.current) {
        clearMenuTimeout();
      }
    }
  }, [visibleMenu]);

  const pageBookmark = () => {
    const location = getCurrentLocation();
    if (!location) return undefined;
    return bookmarks.find(
      (item) => item.start.cfi === location?.start.cfi &&
        item.end.cfi === location?.end.cfi
    );
  };

  const clearMenuTimeout = () => {
    if (visibleMenuTimeout.current) {
      clearTimeout(visibleMenuTimeout.current);
      visibleMenuTimeout.current = null;
    }
  }

  const toggleFullscreen = () => {
    setFullScreen((old) => !old);
  };
  const toggleMenu = () => {
    setVisibleMenu((old) => !old);
  };
  const deleteBookmark = async () => {
    const bookmark = pageBookmark();
    if (!bookmark) {
      console.error('Trying to remove bookmark that does not exist');
      return;
    }
    setBookmarks(await storageService.removeBookmark(ePubFile.path, bookmark));
  }
  const newBookmark = async () => {
    let location = getCurrentLocation();
    setBookmarks(await storageService.addBookmark(ePubFile.path, location));
  }
  const handleMainTap = () => {
    if (dblTapTimer.current) {
      clearTimeout(dblTapTimer.current);
      dblTapTimer.current = null;
      toggleFullscreen();
    } else {
      dblTapTimer.current = setTimeout(() => {
        toggleMenu();
        clearTimeout(dblTapTimer.current);
        dblTapTimer.current = null;
      }, 300);
    }
  }
  const switchTheme = () => {
    const index = Object.values(THEMES).findIndex((t) =>
      t?.body?.background === theme?.body?.background
      && t?.p?.color === theme?.p?.color
    );
    const nextTheme =
      Object.values(THEMES)[(index + 1) % Object.values(THEMES).length];

    changeTheme(nextTheme);
  };

  const renderMenu = () => {
    return (
      <View style={{ position: 'absolute', top: 5, left: 5, zIndex: 1000 }}>
        <View style={{
          backgroundColor: appTheme.backgroundColor,
          borderRadius: 20,
          borderWidth: 2,
          alignSelf: 'flex-start',
          flexDirection: 'row',
        }}>
          <Button
            onPress={() => {
              setShowBookmarkList(!showBookmarkList);
              clearMenuTimeout();
            }}
            source={require('../../../../img/bookmark.png')}
            imgStyle={{ width: 24, height: 24 }}
            buttonStyle= {{ borderWidth: 0, borderRightWidth: 1 }} />
          <Button
            onPress={() => {
              switchTheme();
              setShowBookmarkList(false);
              clearMenuTimeout();
            }}
            source={require('../../../../img/switch-theme.png')}
            imgStyle={{ width: 24, height: 24 }} 
            buttonStyle= {{ borderWidth: 0 }} />
          { selectedText && !/\s/.test(selectedText) &&
            <Button
              onPress={() => { Linking.openURL(
                `https://fr.wiktionary.org/wiki/${selectedText}`
              ); }}
              source={require('../../../../img/wlogo.png')}
              imgStyle={{ width: 24, height: 24 }}
              buttonStyle= {{ borderWidth: 0, borderLeftWidth: 1 }} />
          }
        </View>
        <View style={{ backgroundColor: appTheme.backgroundColor }}>
          {showBookmarkList && pageBookmark() === undefined && (
            <Button
              onPress={() => {
                newBookmark();
                setVisibleMenu(false);
              }}
              label={translation.epub.bookmarkThisPage} />
          )}
          {showBookmarkList && (
            bookmarks.map((bookmark, index) => (
              <Button
                onPress={() => {
                  goToLocation(bookmark.start.cfi);
                }}
                key={index}
                label={pagePct(bookmark)} />
            ))
          )}
        </View>
      </View>
    )
  }


  return (
    <View style={[{ flex: 1 }, isFullScreen && style.fullscreen]}>
      {pageBookmark() !== undefined && (
        <View style={{ position: 'absolute', top: 0, right: 5, zIndex: 1000 }}>
          <Button onPress={deleteBookmark}
            source={require('../../../../img/bookmark.png')}
            imgStyle={{ width: 36, height: 36 }}
            buttonStyle={{ borderWidth: 0 }} />
        </View>
      )}
      {visibleMenu && renderMenu()}
      <Reader
        src={`${fileToShow}`}
        fileSystem={useFileSystem}
        onReady={() => {
          if (savedLocation) {
            console.debug('Reader ready. Go to: ', savedLocation);
            goToLocation(savedLocation.start.cfi);
            setPaginationText(pagePct(savedLocation));
          }
        }}
        onLocationChange={(total, loc) => {
          setVisibleMenu(false);
          if (loc && loc.start.percentage > 0) {
            setPaginationText(pagePct(loc));
          }
          (async () => {
            await storageService.setCurrentPage(
              ePubFile.path,
              getCurrentLocation(),
            );
          })();
        }}
        injectedJavascript={`
          rendition.on('click', (e) => {
            if (e.target.closest('a') === null) {
              reactNativeWebview.postMessage(JSON.stringify({
                type: 'onSingleTap',
                originalEvent: e,
              }));
            }
          });
        `}
        enableSelection={true}
        onWebViewMessage={(e) => {
          if (e?.type == 'onSingleTap') {
            setSelectedText('');
            handleMainTap();
          } else {
            console.log(e);
          }
        }}
        onSelected={(_selectedText, cfiRange) => {
          setSelectedText(_selectedText);
          setVisibleMenu(true);
        }}
        onSwipeUp={() => { goNext(); }}
        onSwipeDown={() => { goPrevious(); }}
      />
      <Text style={{ textAlign: 'center' }}>
        {paginationText}
      </Text>
    </View>
  );
};

EpubTab.visible = ({ files }) => files.some((f) => f.type === 'epub');

export default EpubTab;
