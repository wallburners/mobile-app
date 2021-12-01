import React, {Component, useState} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Modal,
  Alert,
  View
} from 'react-native';


function ButonMore(){
    const [modalVisible, setModalVisible] = useState(false);
    return(
    <SafeAreaView >
        <TouchableOpacity onPress={() => setModalVisible(!modalVisible)}>
            <Text style={styles.logo}>...</Text>
            <View style={styles.centeredView}>
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                Alert.alert("Modal has been closed.");
                setModalVisible(!modalVisible);
                }}
            >
            <View style={styles.centeredView}>
            <View style={styles.modalView}>
                <Text style={styles.modalText}>Hello World!</Text>
                <TouchableOpacity onPress={() => setModalVisible(!modalVisible)}>
                    <Text style={{fontSize:50, color:'#FFFFFF'}}>X</Text>
                </TouchableOpacity>
            </View>
            </View>
        </Modal>
    </View>
    </TouchableOpacity>
    </SafeAreaView>
    )
  }

const styles = StyleSheet.create({

    container:{
        position: 'absolute',
        width: 425,
        height: 900,
        left: 0,
        top: 0,
        backgroundColor:'#121212',
    },
    logo:{
        position: 'absolute',
        width: 125,
        top:-20,
        right:-60,
        fontSize:50,
        color:'#FFFFFF'
      },
    centeredView: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        marginTop:725,
      },
      modalView: {
        margin: 20,
        backgroundColor: "#242525",
        borderRadius: 20,
        padding: 50,
        alignItems: "center",
        shadowColor: "#000",
        shadowOffset: {
          width: 0,
          height: 2
        },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5
      },
      button: {
        borderRadius: 20,
        padding: 10,
        elevation: 2
      },
      buttonOpen: {
        backgroundColor: "#F194FF",
      },
      buttonClose: {
        backgroundColor: "#2196F3",
      },
      textStyle: {
        color: "white",
        fontWeight: "bold",
        textAlign: "center"
      },
      modalText: {
        marginBottom: 15,
        textAlign: "center",
        color:'#FFFFFF',
      }
});

export default ButonMore;