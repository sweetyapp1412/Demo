import React, { useState, useEffect } from 'react';
import { View, Image, StyleSheet,TouchableOpacity} from 'react-native';
import { useNavigation } from '@react-navigation/native';
const Dynamicimage = (props) => {
  const [aspectRatio, setAspectRatio] = useState(null);
  const navigation = useNavigation();
  useEffect(() => {
    const fetchImageDimensions = async () => {
      try {
        const { width, height } = await getImageSize(props.passedData);
        const calculatedAspectRatio = width / height;
        setAspectRatio(calculatedAspectRatio);
      } catch (error) {
        console.error('Error fetching image dimensions:', error);
      }
    };

    fetchImageDimensions();
  },[props.passedData]);

  const getImageSize = (uri) => {
    return new Promise((resolve, reject) => {
      Image.getSize(
        uri,
        (width, height) => resolve({ width, height }),
        (error) => reject(error)
      );
    });
  };

  return (
    <View style={styles.container}>
      {aspectRatio && (
        <TouchableOpacity onPress={() => navigation.navigate('Detail Screen', { image: props.passedData })}>
        <Image
          source={{ uri: props.passedData }}
          style={[styles.image, { aspectRatio }]}
          resizeMode="cover"
        />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
  },
  image: {
    width: '100%',
  },
});

export default Dynamicimage;