import { useState, useEffect, useRef, use } from "react";
import { View } from "react-native";
import { Reader, Themes, useReader } from '@antoine-wbr/epubjs-react-native-core';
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

import style from './EpubStyle';

const THEMES = Object.values(Themes);

const EpubTab = ({ files }) => {
  const ePubFile = files.find((f) => f.type === 'epub');
  const [isFullScreen, setFullScreen] = useState(false);
  const [visibleMenu, setVisibleMenu] = useState(false);
  const [showBookmarkList, setShowBookmarkList] = useState(false);
  const [bookmarks, setBookmarks] = useState([]);
  const visibleMenuTimeout = useRef(null);
  const navigation = useNavigation();
  const [initialLocation, setInitialLocation] = useState(null);
  const dblTapTimer = useRef(null);
  const {
    getCurrentLocation,
    goToLocation,
    theme,
    changeTheme,
  } = useReader();
  const translation = useTranslation();
  const fileName = ePubFile.path.substring(
    ePubFile.path.lastIndexOf("/") + 1,
  );
  const fileToShow = `${DocumentDirectoryPath}/${fileName}`;

  useEffect(() => {
    console.debug(`Copying ${ePubFile.path} to ${fileToShow}`);
    copyFile(ePubFile.path, fileToShow);
    storageService.getBookmarks(ePubFile.path).then((loadedBookmarks) => {
      setBookmarks(loadedBookmarks);
    });
    storageService.getCurrentPage(ePubFile.path).then((location) => {
      if (location) {
        console.log('Last known location:', location);
        setInitialLocation(location);
        goToLocation(location.start.cfi);
      }
    });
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
      visibleMenuTimeout.current = setTimeout(() => { setVisibleMenu(false); }, 2000);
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
                label={`${translation.epub.page} ${bookmark.start.location}`} />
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
              console.log('Reader ready. Go to: ', initialLocation);
              if (initialLocation) {
                goToLocation(initialLocation.start.cfi);
              }
            }}
            onSingleTap={handleMainTap}
            onLocationChange={() => {
              setVisibleMenu(false);
              (async () => {
                await storageService.setCurrentPage(
                  ePubFile.path,
                  getCurrentLocation(),
                );
              })();
            }}
          />
    </View>
  );
};

EpubTab.visible = ({ files }) => files.some((f) => f.type === 'epub');

export default EpubTab;
