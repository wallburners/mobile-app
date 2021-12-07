import React, {Component, useState} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  Modal,
  View
} from 'react-native';
import { useTranslation } from '../../context/LanguageContext';


function ButtonMore(){
    const [modalVisible, setModalVisible] = useState(false);
    const { manageBurn, downloadCertificate } = useTranslation();

    return(
    <SafeAreaView >
        <TouchableOpacity onPress={() => setModalVisible(!modalVisible)}>
            <Text style={styles.logo}>...</Text>
        </TouchableOpacity>
        <View style={styles.centeredView}>
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => {
                setModalVisible(!modalVisible);
                }}
            >
            <View style={styles.centeredView}>
                <View style={styles.modalView}>
                    <Text style={styles.modalText}>{manageBurn}</Text>
                    <Text style={styles.modalText}>{downloadCertificate}</Text>
                    <TouchableOpacity onPress={() => setModalVisible(!modalVisible)}>
                        <Text style={styles.btnClose}>X</Text>
                    </TouchableOpacity>
                </View>
            </View>
            </Modal>
        </View>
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
        right:-100,
        fontSize:50,
        color:'#FFFFFF',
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
      btnClose:{
        fontSize:40,
        color:'#FFFFFF',
      },
      textStyle: {
        position: 'static',  
        color: "white",
        fontWeight: "bold",
        textAlign: "center"
      },
      modalText: {
        marginBottom: 15,
        fontSize: 17,
        textAlign: "center",
        color:'#FFFFFF',
      }
});

export default ButtonMore;