import React, {useEffect, useState} from 'react'
import {View, Text, StyleSheet, FlatList, Image, Dimensions, ActivityIndicator, ScrollView, TouchableOpacity } from 'react-native'
import { useDispatch, useSelector } from 'react-redux';
import WebView from 'react-native-webview';
import { fetchBurns } from '../../API/ApiTest';
import { getBurns } from '../../redux/selectors';
import   Lightbox from 'react-native-lightbox-v2';
import Orientation, {
    useOrientationChange,
    useDeviceOrientationChange,
    useLockListener,
  } from 'react-native-orientation-locker';
  
const WINDOW_WIDTH = Dimensions.get('window').width;
const WINDOW_HEIGHT = Dimensions.get('window').height;

const BurnsListScreen = () => {
    const [loading, setLoading] = useState(true);
    
    const dispatch = useDispatch();
    const burns = useSelector(getBurns);

    
    useEffect(() => {
        fetchBurns(dispatch, () => setLoading(false));
    }, []);
    
    const [isLocked, setLocked] = useState();
    const [orientation, setOrientation] = useState();
    const [deviceOrientation, setDeviceOrientation] = useState();
    const [lock, setLock] = useState();
  
    useEffect(() => {
      checkLocked();
    });
  
    useOrientationChange((o) => {
      setOrientation(o);
    });
  
    useDeviceOrientationChange((o) => {
      setDeviceOrientation(o);
    });
  
    useLockListener((o) => {
      setLocked(o);
    });
  
    function checkLocked() {
      const locked = Orientation.isLocked();
      if (locked !== isLocked) {
        setLocked(locked);
      }
    }

    return (
        <View style={{flex: 1}} >
        { loading ? (
            <ActivityIndicator style={styles.activityIndicator} size='large' color='#FFFFFF' />
            ) : (
        <View style={styles.container} >
            <Lightbox
                doubleTapZoomToCenter={true}
                springConfig={{tension: 15, friction: 7}}
                renderHeader={close => (
                <TouchableOpacity onPress={close}>
                    <Text style={styles.closeButton}>X</Text>
                </TouchableOpacity>
                )}>
            <Image 
                source={{ uri : 'http://3.250.90.248/img/edition/3.jpg' }}
                style={styles.img} />
            </Lightbox>
            <Image 
                source={{ uri : "http://3.250.90.248/img/edition/3-ladyk-arrow.jpg" }}
                style={styles.thumb} />
            <Text style={styles.name}>{burns.name}</Text>
            <Image 
                source={require("../../img/Vector.png")}
                style={styles.logoGroup} />
            <Text style={styles.group}>Rare</Text>
            <Text style={styles.description}>{burns.description}</Text>
            <TouchableOpacity
          activeOpacity={0.9}
          onPress={() => {
            Orientation.lockToLandscape();
            checkLocked();
          }}
          style={{backgroundColor: 'red', width: 150, height:50}}>
          <Text>Lock me to PORTRAIT</Text>
        </TouchableOpacity>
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
    name:{
        position:'absolute',
        fontSize: 30,
        color:'#FFFFFF',
        top: WINDOW_HEIGHT/3.3,
        left: WINDOW_WIDTH/3.7,
        fontFamily: 'Bebas neue'
    },
    group:{
        position:'absolute',
        fontSize: 20,
        color:'#FF8A00',
        top: WINDOW_HEIGHT/2.85,
        left: WINDOW_WIDTH/2.9,
    },
    logoGroup:{
        resizeMode: 'contain',
        position: 'absolute',
        width: WINDOW_WIDTH/25,
        height: WINDOW_HEIGHT/40,
        left: WINDOW_WIDTH/3.6,
        top: WINDOW_WIDTH/1.33,
      },
    description:{
        position:'absolute',
        fontSize: 20,
        color:'#FFFFFF',
        top: WINDOW_HEIGHT/2.6,
        left: WINDOW_WIDTH/3.7,
        width: WINDOW_WIDTH/1.5
    },
    img:{
        position: 'absolute',
        width: WINDOW_WIDTH,
        height: WINDOW_HEIGHT/3.5,
        left: 0,
      },
      thumb:{
        borderRadius: 50,
        position: 'absolute',
        width: WINDOW_WIDTH/6.8,
        height: WINDOW_HEIGHT/14.8,
        left: WINDOW_WIDTH/15,
        top: WINDOW_WIDTH/1.5
      },
      activityIndicator:{
        marginTop: WINDOW_HEIGHT/4,
    },
    closeButton: {
        top: 25,
        color: 'white',
        borderWidth: 1,
        padding: 8,
        textAlign: 'center',
        margin: 10,
        alignSelf: 'flex-start',
        fontSize: 25
      },
})

export default BurnsListScreen