import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Dimensions,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {fetchContents} from '../../API/ApiTest';
import ContentListItem from './ContentListItem';
import {getContents} from '../../redux/selectors';

const WINDOW_WIDTH = Dimensions.get('window').width;
const WINDOW_HEIGHT = Dimensions.get('window').height;

const ContentListScreen = ({pubKey, signednonce, burnId}) => {
  const dispatch = useDispatch();
  const contents = useSelector(getContents);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContents(dispatch, pubKey, signednonce, burnId, () =>
      setLoading(false),
    );
  }, []);

  const _renderItem = ({item}) => {
    return <ContentListItem item={item} />;
  };

  return (
    <View style={{flex: 1}}>
      {loading ? (
        <ActivityIndicator
          style={styles.activityIndicator}
          size="large"
          color="#FFFFFF"
        />
      ) : (
        <View style={styles.container}>
          <FlatList
            showsVerticalScrollIndicator={true}
            vertical
            data={contents}
            renderItem={_renderItem}
            keyExtractor={contents.url}
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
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
    fontSize: 30,
    color: '#FFFFFF',
    fontFamily: 'Bebas neue',
  },
  description: {
    fontSize: 20,
    color: '#FFFFFF',
  },
  activityIndicator: {
    marginLeft: WINDOW_WIDTH / 2.2,
    marginTop: WINDOW_HEIGHT / 4,
  },
});

export default ContentListScreen;
