import React, { useState, useEffect } from 'react';
import { View, Button, Image, ScrollView, StyleSheet, FlatList, Text, TouchableOpacity,SafeAreaView} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Dynamicimage from '../image/Dynamicimage';
export const Firstpage = () => {
    const [images, setImages] = useState([]);
    const [offset, setOffset] = useState(0);
    const navigation = useNavigation();
    useEffect(() => {
        fetchData();
        const unsubscribe = navigation.addListener('focus', () => {
            fetchData();
        });
        return () => {
            unsubscribe;
        }
    }, []);


    const fetchData = async () => {
        setOffset(offset + 1);
        const formdata = new FormData();
        formdata.append("user_id", "108");
        formdata.append("offset", offset);
        formdata.append("type", "popular");
        const requestOptions = {
            method: "POST",
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'multipart/form-data',
            },
            body: formdata,
            redirect: "follow"
        };
        fetch("http://dev3.xicom.us/xttest/getdata.php", requestOptions)
            .then(res => res.json())
            .then(res => {
                if (res.status === "success") {
                    const array = [...images, ...res.images]
                    setImages(array);
                }
                else {
                    alert("Something went wrong")
                }
            })
            .catch((error) => console.error(error));
    }

    const renderData = (item, index) => {
        return (
            <Dynamicimage passedData={item.xt_image}/>
        )
    }
    const renderFooter = () => {
        return (
            <Text
                onPress={() => {
                    fetchData();
                }}
                style={styles.click}>
                Click here to Loadmore...
            </Text>
        )
    }
    return (
        <SafeAreaView style={styles.container}>
        <View style={styles.container}>
            <FlatList
                data={images}
                renderItem={({ item, index }) => (
                    renderData(item, index)
                )}
                keyExtractor={(item, index) => index.toString()}
                ListFooterComponent={renderFooter}
            />
        </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    imageGallery: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
    },
    image: {
        width: '100%',
        aspectRatio: 1,
        marginVertical: 10
    },
    click: {
        fontSize: 20,
        margin: 10,
        borderWidth: 1,
        padding: 5,
        textAlign: 'center',
        color: 'black',
        fontWeight: '700'
    }
});


