import React, { useState, useEffect } from 'react';
import { View, Button, Image, ScrollView, StyleSheet, FlatList, Text, Dimensions, TextInput, TouchableOpacity,PermissionsAndroid,SafeAreaView} from 'react-native';
import { Alert } from '../../node_modules/react-native/types/index';
const width = Dimensions.get('window').width;
const height = Dimensions.get('window').height;
import RNFetchBlob from 'rn-fetch-blob';
import { useNavigation } from '@react-navigation/native';
import { EnquiryHeader } from '../header/Header';
export const Detailscreen = ({ route }) => {
    const [name, setName] = useState('');
    const [nameVisible, setNameVisible] = useState(false);
    const [lastname, setLastname] = useState('');
    const [lastnameVisible, setLastnameVisible] = useState(false);
    const [email, setEmail] = useState('');
    const [emailVisible, setEmailVisible] = useState(false);
    const [checkemailVisible, setCheckEmailVisible] = useState(false);
    const [mobile, setMobile] = useState('');
    const [mobileVisible, setMobileVisible] = useState(false);
    const [imageuri, setImageuri] = useState('');
    const navigation = useNavigation()
    CheckTextInputIsEmptyOrNot = async () => {
        if (!name.trim()) {
            setNameVisible(true)
            return;
        }

        if (!lastname.trim()) {
            setLastnameVisible(true)
            return;
        }

        if (!email.trim()) {
            setEmailVisible(true)
            return;
        }
        if (email != '') {
            let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w\w+)+$/;
            if (reg.test(email) === false) {
                setCheckEmailVisible(true)
                return;
            }
        }
        if (!mobile.trim() || mobile.length < 10) {
            setMobileVisible(true)
            return;
        }
        else {
            checkPermission();
        }
    }

    const checkPermission = async () => {
        if (Platform.OS === 'ios') {
          downloadImage();
        } else {
          try {
            const granted = await PermissionsAndroid.request(
              PermissionsAndroid.PERMISSIONS.READ_MEDIA_IMAGES,
              {
                title: 'Storage Permission Required',
                message:
                  'App needs access to your storage to download Photos',
              }
            );
            if (granted === PermissionsAndroid.RESULTS.GRANTED) {
              console.log('Storage Permission Granted.');
              downloadImage();
            } else {
              alert('Storage Permission Not Granted');
            }
          } catch (err) {
            // To handle permission related exception
            console.warn(err);
          }
        }
      };
    
      const downloadImage = () => {
        let date = new Date();
        let image_URL = route.params.image;    
        let ext = getExtention(image_URL);
        ext = '.' + ext[0];
        const { config, fs } = RNFetchBlob;
        let PictureDir = fs.dirs.PictureDir;
        let options = {
          fileCache: true,
          addAndroidDownloads: {
            useDownloadManager: true,
            notification: true,
            path:
              PictureDir +
              '/image_' + 
              Math.floor(date.getTime() + date.getSeconds() / 2) +
              ext,
            description: 'Image',
          },
        };
        config(options)
          .fetch('GET', image_URL)
          .then(res => {
            console.log('res -> ', JSON.stringify(res.data));
            postData(`file://${res.data}`)
          });
      };
    
      const getExtention = filename => {
        return /[.]/.exec(filename) ?
                 /[^.]+$/.exec(filename) : undefined;
      };
    

    const postData = (path) => {
        console.log("path", path);
        const formdata = new FormData();
        formdata.append("first_name", name);
        formdata.append("last_name", lastname);
        formdata.append("email", email);
        formdata.append("phone", mobile);
        formdata.append('user_image', {
            uri: path,
            type: 'image/jpeg',
            name: 'profile-picture'
        })
        const requestOptions = {
            method: "POST",
            body: formdata,
            redirect: "follow"
        };

        fetch("http://dev3.xicom.us/xttest/savedata.php", requestOptions)
            .then((response) => {
                if(response.status === 200){
                   alert("Post data successfully");
                   navigation.navigate('Firstpage');
                }
                else{
                    alert("Something went wrong")
                }
            })
            .then((result) => console.log(result))
            .catch((error) => console.error(error));
    }
    return (
        <SafeAreaView style={styles.container}>
        <View style={styles.container}>
            <EnquiryHeader/>
            <Image
                resizeMode='cover'
                source={{ uri: route.params.image }}
                style={{ height: height / 2.7, width: width,marginVertical:5}}
            />
            <View style={styles.view}>
                <Text style={styles.text}>First name</Text>
                <TextInput style={styles.input}
                    underlineColorAndroid="transparent"
                    placeholderTextColor={'black'}
                    autoCapitalize="none"
                    onChangeText={name => { setName(name), setNameVisible(false) }}
                />
            </View>

            {nameVisible ?
                <Text style={styles.textDanger}>Please enter your first name</Text>
                : null}

            <View style={styles.view}>
                <Text style={styles.text}>Last name</Text>
                <TextInput style={styles.input}
                    underlineColorAndroid="transparent"
                    placeholderTextColor={'black'}
                    autoCapitalize="none"
                    onChangeText={lastname => { setLastname(lastname), setLastnameVisible(false) }}
                />
            </View>

            {lastnameVisible ?
                <Text style={styles.textDanger}>Please enter your last name</Text>
                : null}

            <View style={styles.view}>
                <Text style={styles.text}>Email</Text>
                <TextInput style={styles.input}
                    underlineColorAndroid="transparent"
                    placeholderTextColor={'black'}
                    autoCapitalize="none"
                    onChangeText={email => { setEmail(email), setEmailVisible(false), setCheckEmailVisible(false) }}
                />
            </View>

            {emailVisible ?
                <Text style={styles.textDanger}>Please enter your email</Text>
                : null}

            {checkemailVisible ?
                <Text style={styles.textDanger}>Please enter your correct email</Text>
                : null}


            <View style={styles.view}>
                <Text style={styles.text}>Phone</Text>
                <TextInput style={styles.input}
                    underlineColorAndroid="transparent"
                    placeholderTextColor={'black'}
                    autoCapitalize="none"
                    keyboardType='number-pad'
                    maxLength={10}
                    onChangeText={mobile => { setMobile(mobile), setMobileVisible(false) }}
                />
            </View>

            {mobileVisible ?
                <Text style={styles.textDanger}>Please enter your correct phone number</Text>
                : null}

            <TouchableOpacity
                onPress={() => CheckTextInputIsEmptyOrNot()}
            >
                <View style={styles.button}>
                    <Text style={styles.btntext}>Submit</Text>
                </View>
            </TouchableOpacity>

        </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    input: {
        marginStart: 20,
        borderColor: '#374550',
        borderWidth: 1,
        fontSize: 16,
        backgroundColor: 'white',
        flex: 1,
        padding:10
    },
    view: {
        flexDirection: 'row',
        margin: 10,
        alignItems: 'center'
    },
    text: {
        fontSize: 16,
        color: 'black',
        fontWeight: '700',
        width: width / 4
    },
    button: {
        alignItems: 'flex-end'
    },
    btntext: {
        borderWidth: 1,
        margin: 10,
        padding: 10,
        alignItems: 'flex-end',
        fontSize: 16,
        color: 'black',
        fontWeight: '700',
    },
    textDanger: {
        color: "#dc3545",
        textAlign: 'right',
        marginEnd: 20
    },
});


