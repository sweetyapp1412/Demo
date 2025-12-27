// import React from 'react';
// import 'react-native-gesture-handler';
// import { createStackNavigator } from '@react-navigation/stack';
// import { NavigationContainer } from '@react-navigation/native';
// import { Firstpage } from './src/screen/Firstpage';
// import { Detailscreen } from './src/screen/Detailscreen';
// import Splash from './src/screen/Splash';
// const Stack = createStackNavigator();
// function App() {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator>
//         <Stack.Screen name="Firstpage" component={Splash} options={{ headerShown: false }} />
//         <Stack.Screen name="Detail Screen" component={Detailscreen} options={{ headerShown: false }} />
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }
// export default App;



import React, { useState } from 'react';
import {
  SafeAreaView,
  Dimensions,
  Pressable,
  Text,
  StyleSheet,
  View,
} from 'react-native';
import Share from 'react-native-share';
import RNFS from 'react-native-fs';
import { FFmpegKit, ReturnCode, FFmpegKitConfig } from 'ffmpeg-kit-react-native';
import { FFmpegExecuteResponse, FFmpegSession, FFmpegKitLogLevel } from '@react-native-ffmpeg/ffmpeg';
import ImagePicker from 'react-native-image-crop-picker';
const SCREEN_WIDTH = Dimensions.get('screen').width;
const SCREEN_HEIGHT = Dimensions.get('screen').height;
import RNFetchBlob from 'rn-fetch-blob';
const getFileNameFromPath = path => {
  const fragments = path.split('/');
  let fileName = fragments[fragments.length - 1];
  fileName = fileName.split('.')[0];
  return fileName;
};

const App = () => {
  const [selectedVideo, setSelectedVideo] = useState(null); // {uri: <string>, localFileName: <string>, creationDate: <Date>}

  const [selectedImage, setSelectedImage] = useState(null);
  const handlePressSelectVideoButton = () => {
    ImagePicker.openPicker({
      mediaType: 'video',
    }).then(videoAsset => {
      console.log(`Selected video ${JSON.stringify(videoAsset, null, 2)}`);
      setSelectedVideo({
        uri: videoAsset.sourceURL || videoAsset.path,
        localFileName: getFileNameFromPath(videoAsset.path),
        creationDate: videoAsset.creationDate,
      });
    });
  };

  const handlePressSelectImageButton = () => {
    ImagePicker.openPicker({
      mediaType: 'image',
    }).then(videoAsset => {
      console.log(`Selected image ${JSON.stringify(videoAsset, null, 2)}`);
      setSelectedImage({
        uri: videoAsset.sourceURL || videoAsset.path,
        localFileName: getFileNameFromPath(videoAsset.path),
        creationDate: videoAsset.creationDate,
      });
    });
  };



  const handleVideoLoad = () => {
    // console.log("video uri", selectedVideo.uri);
    // console.log("image uri", selectedImage.uri);
    // let outputImagePath = `${RNFS.CachesDirectoryPath}/merged_video${selectedVideo.localFileName}.mp4`;
    // console.log("outputImagePath",outputImagePath);
    const imageuri = "https://mrpolitics.co.in/image/banner_category/sweety.png";
    //const imageuri = "https://mrpolitics.co.in/image/pro_by_admin/90290profile-picture";
   // const videouri = "https://upsoftech.com/video/video.mp4";
   const videouri = "https://mrpolitics.co.in/image/video/sweety.mp4";
    const gifuri = "https://upsoftech.com/video/first.gif";
    const audiouri = "https://upsoftech.com/video/first.mp3";
    let date = new Date();
    const { config, fs } = RNFetchBlob;
    let PictureDir = fs.dirs.PictureDir;
    let outputImagePath = {
      fileCache: true,
      addAndroidDownloads: {
        useDownloadManager: true,
        notification: true,
        path:
          PictureDir +
          '/image_' +
          Math.floor(date.getTime() + date.getSeconds() / 2) +
          ".mp4",
        description: 'Image',
      },
    };
    console.log("outputImagePath", outputImagePath.addAndroidDownloads.path);
    
    // FFmpegKit.execute(
    //   `-i "${videouri}" -i "${imageuri}" -filter_complex "[0:v][1:v] overlay=25:25:enable='between(t,0,20)',format=yuva420p" ${outputImagePath.addAndroidDownloads.path}"`,
    // )
    // FFmpegKit.execute(
    //   `-loop 1 -i ${imageuri} -i ${audiouri} -i ${gifuri} -filter_complex "[2:v]scale=320:240,setsar=1[v]; [0:v][v]overlay" -shortest ${outputImagePath.addAndroidDownloads.path}`,
    // )

    // FFmpegKit.execute(
    //   `-i "${videouri}" -i "${imageuri}" -filter_complex "[0:v]scale=1080:1920,setsar=1[scaled];[scaled][1:v]overlay=25:25:enable='between(t,0,30)',format=yuva420p" -c:a copy "${outputImagePath.addAndroidDownloads.path}"`
    // )
    FFmpegKit.execute(
      `-i "${videouri}" -i "${imageuri}" -filter_complex "[0:v][1:v]overlay=0:0:enable='between(t,0,30)'" -c:a copy "${outputImagePath.addAndroidDownloads.path}"`,
    )
    .then(async session => {
      const state = FFmpegKitConfig.sessionStateToString(
        await session.getState(),
      );
      const returnCode = await session.getReturnCode();
      const failStackTrace = await session.getFailStackTrace();
      const duration = await session.getDuration();

      if (ReturnCode.isSuccess(returnCode)) {
        console.log(
          `Encode completed successfully in ${duration} milliseconds;`,
        );
        console.log("success outputImagePath", outputImagePath);
        const videouri = `file://${outputImagePath.addAndroidDownloads.path}`;
        console.log("videouri", videouri);
        shareVideo(videouri)
      } else if (ReturnCode.isCancel(returnCode)) {
        console.log('Encode canceled');
      } else {
        console.log(
          `Encode failed with state ${state} and rc ${returnCode}.${(failStackTrace, '\\n')
          }`,
        );
      }
    });
  };


  const shareVideo = async (videouri) => {
    let shareImage = {
        title: 'Share Video',
        url: videouri,
        type: 'video/mp4',
        message: "sweety"
    };
    Share.open(shareImage)
        .then((res) => {
            console.log(res);
        })
        .catch((err) => {
            err && console.log(err);
        });
}


  

  return (
    <SafeAreaView style={styles.mainContainer}>
      <Text
        onPress={() => handleVideoLoad()}
        style={{ margin: 20 }}
      >selected</Text>

      <View>
        <Pressable
          style={styles.buttonContainer}
          onPress={handlePressSelectVideoButton}>
          <Text style={styles.buttonText}>Select a video</Text>
        </Pressable>
        <Pressable
          style={styles.buttonContainer}
          onPress={handlePressSelectImageButton}>
          <Text style={styles.buttonText}>Select image</Text>
        </Pressable>
      </View>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContainer: {
    backgroundColor: '#000',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 16,
    margin: 10
  },
  buttonText: {
    color: '#fff',
  },
  videoContainer: {
    width: SCREEN_WIDTH,
    height: 0.6 * SCREEN_HEIGHT,
    backgroundColor: 'rgba(255,255,255,0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'green',
  },
  video: {
    height: '100%',
    width: '100%',
  },
});

export default App;




