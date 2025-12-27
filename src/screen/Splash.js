import React from 'react';
import { StyleSheet, Text, View, ImageBackground, Image, TouchableOpacity } from 'react-native';

export default function Splash() {
  return (
    <View style={styles.container}>
        <View style={styles.overlay}>
          <View style={styles.faceImageContainer}>
            <Image 
              source={{ uri: 'https://img.freepik.com/premium-photo/beautiful-yo…e-girl-wallpaper-background-photo_877869-8916.jpg' }} 
              style={styles.faceImage}
            />
          </View>
          <View style={styles.topIconsContainer}>
            <TouchableOpacity style={styles.iconButton}>
              <Image source={{ uri: 'https://cdn.pixabay.com/photo/2020/06/14/20/21/start-5299340_640.png' }} style={styles.icon} />
              <Text style={styles.iconText}>Start</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconButton}>
              <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSAo8Xk0Mf2Vgz8ulmv7kZZPrvT0Jgviw2PPQ&s' }} style={styles.icon} />
              <Text style={styles.iconText}>My Creation</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.title}>Blender Photo Editor</Text>
          <View style={styles.bottomIconsContainer}>
            <TouchableOpacity style={styles.bottomIconButton}>
              <Image source={{ uri: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlDGr2mtPaZrinDAwjcyiegUd1LCzdM-W25Q&s' }} style={styles.bottomIcon} />
              <Text style={styles.bottomIconText}>Rateus</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.bottomIconButton}>
              <Image source={{ uri: 'https://i.pinimg.com/originals/9d/7d/7c/9d7d7c20cd2f6b573c90f2fb88da424a.png' }} style={styles.bottomIcon} />
              <Text style={styles.bottomIconText}>Share</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.bottomIconButton}>
              <Image source={{ uri: 'https://cdn.unenvironment.org/switchafricagreen/s3fs-public/inline-images/componentA.png' }} style={styles.bottomIcon} />
              <Text style={styles.bottomIconText}>Policy</Text>
            </TouchableOpacity>
          </View>
        </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundImage: {
    flex: 1,
    resizeMode: 'cover',
    width: '100%',
    height: '100%',
  },
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  faceImageContainer: {
    width: '100%',
    height:'100%',
  },
  faceImage: {
    width: '100%',
    height:'60%',
  },
  topIconsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '80%',
    position: 'absolute',
    top: '50%',
  },
  iconButton: {
    alignItems: 'center',
  },
  icon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 5,
  },
  iconText: {
    color: 'black',
    fontSize: 16,
  },
  title: {
    fontSize: 24,
    color: 'red',
    fontWeight: 'bold',
    position: 'absolute',
    top: '70%',
  },
  bottomIconsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    position: 'absolute',
    bottom: 30,
  },
  bottomIconButton: {
    alignItems: 'center',
  },
  bottomIcon: {
    width: 50,
    height: 50,
    marginBottom: 5,
  },
  bottomIconText: {
    color: 'black',
    fontSize: 14,
  },
});
