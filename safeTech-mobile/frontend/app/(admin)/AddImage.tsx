import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  ToastAndroid,
  ActivityIndicator,
  ScrollView,
  BackHandler,
  Image,
  StyleSheet,
  SafeAreaView,
  TouchableWithoutFeedback,
  Keyboard,
  Platform,
  Alert,
} from 'react-native';
import {Avatar} from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {RadioButton} from 'react-native-paper';
import Toast from 'react-native-toast-message';
import { Entypo, Ionicons } from '@expo/vector-icons';
import ImageCropPicker from 'react-native-image-crop-picker';
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system";
import API_BASE_URL from '@/common/ApiUrl';
import axios from 'axios';
import { router } from 'expo-router';


const EditProfile = () => {
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imageBase64, setImageBase64] = useState(null)


  const pickImage=async()=>{

    try {
      // request permission if needed
      if (Platform.OS !== "web") {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (status !== "granted") {
          Alert.alert("Permission Denied", "We need camera roll permissions to upload an image");
          return;
        }
      }
       const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: "images",
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.5, // lower quality for smaller base64
        base64: true,
      });
       if (!result.canceled) {
        setImage(result.assets[0].uri);

        // if base64 is provided, use it

        if (result.assets[0].base64) {
          setImageBase64(result.assets[0].base64);
        } else {
          // otherwise, convert to base64
          const base64 = await FileSystem.readAsStringAsync(result.assets[0].uri, {
            encoding: FileSystem.EncodingType.Base64,
          });

          setImageBase64(base64);
        }
      }

    }catch{
       console.error("Error picking image:", error);
      Alert.alert("Error", "There was a problem selecting your image");
    }


  }
const handleSubmit = async () => {
    if (!image) {
        Alert.alert("Error", "Please select an image");
        return;
    }

    try {
        setLoading(true);
        const token = await AsyncStorage.getItem('token');
        const filename = `image_${Date.now()}.png`;

        const formData = new FormData();
        formData.append('image', {
            uri: image,
            name: filename,
            type: 'image/png',
        });

        const response = await fetch(`${API_BASE_URL}/addImage`, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
            },
            body: formData,
        });

        const data = await response.json();

        if (!response.ok) throw new Error(data.message || "Something went wrong");

        Alert.alert("Success", "Your image posted!");
        setImage(null);
        setImageBase64(null);
        router.push('/')
    } catch (error) {
        console.error("Error creating post:", error);
        Alert.alert("Error", "An error occurred: " + error.message);
    } finally {
        setLoading(false);
    }
};
  


 



  
  return (
  <View >
      <View>
        <View style={styles.header}>
          <TouchableOpacity className='mt-10' onPress={()=>router.replace('/(root)/(tabs)/Profile')}>
           <Entypo name="chevron-left" size={38} color="black" />
          </TouchableOpacity>
          <View style={{flex: 3}}>
            <Text className=' text-center mt-10 font-semibold text-2xl'>Edit Profile</Text>
          </View>
          <View style={{flex: 1}}></View>
        </View>
       

        <View
          style={{
            marginTop: 50,
            marginHorizontal: 22,
          }}>
        

           <TouchableOpacity className='border p-4 mt-20' onPress={pickImage} >
                {image ? (
                  <Image source={{ uri: image }} className='w-32 h-32 rounded-full' />
                ) : (
                  <View >
                    <Ionicons name="image-outline" size={40}  />
                    <Text className='font-bold' >Tap to select image</Text>
                  </View>
                )}
              </TouchableOpacity>
        </View>
        <View className='mt-10' style={styles.button} >
          <TouchableOpacity className='mt-10' style={styles.inBut} onPress={handleSubmit} >
            <View>
              <Text style={styles.textSign}>Update Profile</Text>
            </View>
          </TouchableOpacity>
        </View>

        
      </View>
  </View>
  );
}

export default EditProfile;
const styles = StyleSheet.create({

  loading: {
    flex: 1,
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    opacity: 0.5,
    backgroundColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
    height: 1000,
  },
  button: {
    marginTop: 0,
    alignItems: 'center',

  },
  textSign: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
  },
  inBut: {
    width: '70%',
    backgroundColor: 'red',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingVertical: 15,
    borderRadius: 50,
  },
  header: {
    backgroundColor: 'white',
    flexDirection: 'row',
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatar: {
    borderRadius: 80,
    marginTop: 50,
    backgroundColor: 'white',
    height: 160,
    width: 160,
    padding: 8,
    borderColor: '#ccc',
    borderWidth: 1,
    elevation: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  camDiv: {
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  camIconDiv: {
    position: 'absolute',
    right: 142,
    zIndex: 1,
    bottom: 5,
    height: 36,
    width: 36,
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 18,
  },
  cameraIcon: {
    color: 'white',
  },
  backIcon: {
    marginLeft: 20,
    color: 'white',
  },
  nameText: {
    color: 'white',
    fontSize: 24,

    fontStyle: 'normal',
    fontFamily: 'Open Sans',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  infoEditView: {
    marginTop: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderColor: '#e6e6e6',
    borderBottomWidth: 1,
    paddingBottom: 5,
  },
  infoEditFirst_text: {
    color: '#7d7c7c',
    fontSize: 16,
    fontWeight: '400',
  },
  infoEditSecond_text: {
    color: 'black',
    fontStyle: 'normal',
    fontFamily: 'Open Sans',
    fontSize: 15,
    textAlignVertical: 'center',
    textAlign: 'right',
  },
  radioView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioText: {
    color: 'black',
    fontSize: 15,
  },
});