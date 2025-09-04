import { useContext, useState } from 'react';
import { Button, Image, View, StyleSheet, Alert, Text } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import * as FileSystem from 'expo-file-system';
import React from 'react';
import axios from 'axios';
import API_BASE_URL from '@/common/ApiUrl';
import { SocketContextProvider, useSocketContext } from '@/components/SocketContextProvider';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AddImage() {
  const [image, setImage] = useState<string | null>(null);
  const [base64Image, setBase64Image] = useState<string | null>(null);
  const [dataUrl, setDataUrl] = useState<string | null>(null); // New state for the data URL

  const pickImage = async () => {
    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images, // Use the right media type option
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    console.log(result);

    if (!result.canceled) {
      const selectedImageUri = result.assets[0].uri;
      setImage(selectedImageUri);
      convertToBase64(selectedImageUri); // Convert to base64 after selecting the image
    }
  };

  const convertToBase64 = async (uri: string) => {
    try {
      const base64 = await FileSystem.readAsStringAsync(uri, {
        encoding: FileSystem.EncodingType.Base64,
      });
      setBase64Image(base64);
      
      // Constructing the data URL
      const mimeType = uri.split('.').pop() === 'png' ? 'image/png' : 'image/jpeg'; // Adjust based on the file type
      const dataUrl = `data:${mimeType};base64,${base64}`;
      setImage(dataUrl);
    } catch (error) {
      Alert.alert("Error", "Failed to convert image to base64.");
      console.error(error);
    }
  };

    const handleUpload = async() => { 
            const user = await AsyncStorage.getItem("userId");

    const formdata = {
      image,
      userId:user
     
    };
    console.log(formdata);
    axios
      .post(`${API_BASE_URL}/addImage`, formdata)
      .then(res => {console.log(res.data)
        if(res.data.status=="Ok"){
          Alert.alert("ADDED, SUccesffully")
        }
      });
  };


  return (
    <View style={styles.container}>
      <Button title="Pick an image from camera roll" onPress={pickImage} />
      {image && <Image source={{ uri: image }} style={styles.image} />}
      {base64Image && <Text>Base64 string length: {base64Image.length}</Text>}
      {dataUrl && (
        <Text>Data URL length: {dataUrl.length}</Text> // Display the length of the data URL
      )}
      <Button title='UPLOAD' onPress={handleUpload}/>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  image: {
    width: 200,
    height: 200,
  },
});