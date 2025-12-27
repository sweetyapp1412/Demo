import { StyleSheet, Text, View, Image,TouchableOpacity} from "react-native";
import { useNavigation } from '@react-navigation/core';
export const EnquiryHeader = () => {
    const navigation = useNavigation();
    return (
        <View style={styles.card}>
            <View style={styles.back}>
                <TouchableOpacity
                onPress={()=>navigation.navigate('Firstpage')}>
                <Image
                    resizeMode='contain'
                    source={require('../assets/back.png')}
                    onPress={() => navigation.goBack()}
                    style={styles.image}
                />
                </TouchableOpacity>
                <Text style={styles.text}>Detail Screen</Text>
            </View>

        </View>

    );
}
const styles = StyleSheet.create({
    card: {
        backgroundColor: '#fff',
        borderBottomWidth: 1,
        borderColor: '#ddd',
        padding:2
    },
    back: {
        backgroundColor: 'white',
        padding: 10,
        flexDirection: 'row'
    },
    image:{ 
        height: 24, 
        width: 24 
    },
    text:{ 
        color: 'black', 
        fontSize: 16, 
        flex: 1, 
        fontFamily: 'Poppins-SemiBold', 
        fontWeight: '700', 
        textAlign: 'center' 
    }
});