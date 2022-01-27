import React, {useEffect, useState} from 'react';
import {
  ActivityIndicator,
  Dimensions,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  ImageBackground,
  ScrollView,
  FlatList,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {fetchBurns, fetchBurnsImage} from '../../API/ApiTest';
import {getBurns, getBurnsImage} from '../../redux/selectors';
import Lightbox from '../Lightbox';
import RenderHtml from 'react-native-render-html';
import BurnListItem from './BurnImageItem';

const WINDOW_WIDTH = Dimensions.get('window').width;
const WINDOW_HEIGHT = Dimensions.get('window').height;

const BurnsListScreen = () => {
  const [loading, setLoading] = useState(true);
  const [showLightbox, setShowLightbox] = useState(false);
  const dispatch = useDispatch();
  const burns = useSelector(getBurns);

  useEffect(() => {
    fetchBurns(dispatch, () => setLoading(false));
  }, []);

  const tagsStyles = {
    p: {
      color: '#FFFFFF',
      fontSize: 20,
      fontFamily: 'Bebas neue',
    },
  };

  const source = {
    html: burns.description,
  };

  return (
    <View style={{flex: 1, position: 'relative'}}>
      {showLightbox && (
        <Lightbox
          url={'https://int.wallburners.art/img/edition/3.jpg'}
          onClose={() => setShowLightbox(false)}
        />
      )}
      {loading ? (
        <ActivityIndicator
          style={styles.activityIndicator}
          size="large"
          color="#FFFFFF"
        />
      ) : (
        <View style={styles.container}>
          <TouchableOpacity onPress={() => setShowLightbox(true)}>
            <ImageBackground
              source={{uri: 'https://int.wallburners.art/img/edition/3.jpg'}}
              resizeMode="cover"
              blurRadius={10}>
              <Image
                source={{uri: 'https://int.wallburners.art/img/edition/3.jpg'}}
                style={styles.img}
              />
            </ImageBackground>
          </TouchableOpacity>
          <Image
            source={{
              uri: 'https://int.wallburners.art/img/edition/3-ladyk-arrow.jpg',
            }}
            style={styles.thumb}
          />
          <Text style={styles.name}>{burns.name}</Text>
          <Image
            source={require('../../img/Vector.png')}
            style={styles.logoGroup}
          />
          <Text style={styles.group}>Rare</Text>
          <View style={styles.description}>
            <RenderHtml
              contentWidth={WINDOW_WIDTH}
              source={source}
              tagsStyles={tagsStyles}
            />
          </View>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  nameContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'right',
  },
  descriptionContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'right',
  },
  name: {
    position: 'absolute',
    fontSize: 30,
    color: '#FFFFFF',
    top: WINDOW_HEIGHT / 1.89,
    left: WINDOW_WIDTH / 5,
    fontFamily: 'Bebas neue',
  },
  group: {
    position: 'absolute',
    fontSize: 20,
    color: '#FF8A00',
    top: WINDOW_HEIGHT / 1.75,
    left: WINDOW_WIDTH / 4,
  },
  logoGroup: {
    resizeMode: 'contain',
    position: 'absolute',
    width: WINDOW_WIDTH / 25,
    height: WINDOW_HEIGHT / 40,
    left: WINDOW_WIDTH / 5,
    top: WINDOW_WIDTH * 1.234,
  },
  description: {
    position: 'absolute',
    fontSize: 20,
    color: '#FFFFFF',
    top: WINDOW_HEIGHT / 1.7,
    left: WINDOW_WIDTH / 5,
    width: WINDOW_WIDTH / 1.5,
  },
  img: {
    resizeMode: 'contain',
    width: WINDOW_WIDTH,
    height: WINDOW_HEIGHT / 2,
  },
  thumb: {
    borderRadius: 50,
    position: 'absolute',
    width: WINDOW_WIDTH / 10,
    height: WINDOW_HEIGHT / 22,
    left: WINDOW_WIDTH / 15,
    top: WINDOW_WIDTH * 1.15,
  },
  activityIndicator: {
    marginTop: WINDOW_HEIGHT / 4,
  },
  closeButton: {
    top: 25,
    color: 'white',
    borderWidth: 1,
    padding: 8,
    textAlign: 'center',
    margin: 10,
    alignSelf: 'flex-start',
    fontSize: 25,
  },
});

export default BurnsListScreen;
