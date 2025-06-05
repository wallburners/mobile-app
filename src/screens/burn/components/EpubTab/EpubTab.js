import { useState, useEffect, useRef, use } from "react";
import { Pressable, TouchableWithoutFeedback, View } from "react-native";
import { Reader, useReader } from '@epubjs-react-native/core';
import { useFileSystem } from '@epubjs-react-native/file-system';
import { useNavigation } from "@react-navigation/native";

import Button from '../../../../components/Button/Button';
import storageService from '../../../../services/StorageService';
import { theme } from '../../../../utils/theme.js';
import { useTranslation } from "../../../../context/LanguageContext";

import style from './EpubStyle';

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
  } = useReader();
  const translation = useTranslation();

  useEffect(() => {
    storageService.getBookmarks(ePubFile.path).then((loadedBookmarks) => {
      setBookmarks(loadedBookmarks);
    });
    storageService.getCurrentPage(ePubFile.path).then((location) => {
      if (location) {
        setInitialLocation(location);
        goToLocation(location.start.cfi);
      }
    });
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
    console.debug('Bookmark to remove:', bookmark);
    console.debug('... from ', bookmarks);
    if (!bookmark) {
      console.error('Trying to remove bookmark that does not exist');
      return;
    }
    setBookmarks(await storageService.removeBookmark(ePubFile.path, bookmark));
  }
  const newBookmark = async () => {
    console.log('Adding new bookmark ...');
    let location = getCurrentLocation();
    console.log('... at location:', location);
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

  return (
      <View style={[{ flex: 1 }, isFullScreen && style.fullscreen]}>
        {pageBookmark() !== undefined && (
          <View style={{ position: 'absolute', top: 0, right: 5, zIndex: 1000 }}>
            <Button onPress={deleteBookmark}
                    source={require('../../../../img/bookmark.png')}
                    imgStyle={{width: 36, height:36}}
                    buttonStyle={{borderWidth: 0}} />
          </View>
        )}
        {visibleMenu && (
          <View style={{ position: 'absolute', top: 5, left: 5, zIndex: 1000}}>
            <View style={{ backgroundColor: theme.backgroundColor, borderRadius: 5, alignSelf: 'flex-start' }}>
              <Button
                onPress={ () => {
                  setShowBookmarkList(true);
                  clearMenuTimeout();
                }}
                source={require('../../../../img/bookmark.png')}
                imgStyle={{ width: 24, height: 24 }} />
            </View>
            <View style={{ backgroundColor: theme.backgroundColor, borderRadius: 5 }}>
              {showBookmarkList && pageBookmark() === undefined && (
                <Button
                  onPress={ () => {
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
                    label={`${translation.epub.page} ${bookmark.start.location}`}
                    style={ style.bookmarkMenuItem } />
                ))
              )}
            </View>
          </View>
        )}
        <Reader
          src={`file://${ePubFile.path}`}
          fileSystem={useFileSystem}
          onReady={() => {
            console.log('Reader ready. Go to: ', initialLocation);
            goToLocation(initialLocation.start.cfi);
          }}
          onSingleTap={toggleMenu}
          onDoubleTap={toggleFullscreen}
          onLocationChange={async () => {
            setVisibleMenu(false);
            await storageService.setCurrentPage(ePubFile.path, getCurrentLocation());
          }}
        />
      </View>
  );
};

EpubTab.visible = ({ files }) => files.some((f) => f.type === 'epub');

export default EpubTab;