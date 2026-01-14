import { Image } from 'expo-image';
import React, { useState } from 'react';
import { Dimensions, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

const { width } = Dimensions.get('window');

export default function Signup() {
    const [email, setEmail] = useState('');
    const [fullname, setFullname] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');

    const handleClear = () => {
        setEmail('');
        setFullname('');
        setUsername('');
        setPassword('');
    };

    return (
        <ScrollView style={{ backgroundColor: 'white' }}>
            <View style={styles.container}>
                <View style={{ height: 40 }} />
                
                <Image
                    source={require('../assets/images/sigin.png')}
                    style={styles.logo} 
                />

                <View style={styles.formWrapper}>
                    <TextInput
                        placeholder="Email"
                        value={email}
                        onChangeText={setEmail}
                        style={styles.input}
                    />
                    
                    <TextInput
                        placeholder="Fullname"
                        value={fullname}
                        onChangeText={setFullname}
                        style={styles.input}
                    />
                    
                    <TextInput
                        placeholder="Username"
                        value={username}
                        onChangeText={setUsername}
                        style={styles.input}
                    />
                    
                    <TextInput
                        placeholder="Password"
                        value={password}
                        onChangeText={setPassword}
                        secureTextEntry={true}
                        style={styles.input}
                    />

                    <View style={styles.buttonContainer}>
                        <TouchableOpacity style={styles.btnSignup}>
                            <Text style={styles.btnText}>SIGNUP</Text>
                        </TouchableOpacity>

                        <TouchableOpacity style={styles.btnClear} onPress={handleClear}>
                            <Text style={styles.btnText}>CLEAR</Text>
                        </TouchableOpacity>
                    </View>
                </View>

            </View>
        </ScrollView >
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        paddingBottom: 40,
    },
    logo: {
        width: 100, 
        height: 100, 
        marginTop: 20,
        marginBottom: 20,
    },
    formWrapper: {
        width: '90%',
        maxWidth: 400,
        alignItems: 'center',
    },
    input: {
        height: 45,
        width: '100%',  
        borderColor: '#0000ff',
        borderWidth: 1,
        borderRadius: 25,
        marginTop: 15,
        paddingHorizontal: 20,
        backgroundColor: '#f9f9f9',
    },
    buttonContainer: {
        flexDirection: 'row',
        marginTop: 30,
        width: '100%',
        justifyContent: 'space-between',
    },
    btnSignup: {
        backgroundColor: '#0000ff',
        paddingVertical: 12,
        borderRadius: 25,
        flex: 1,
        marginRight: 10,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        elevation: 3,
    },
    btnClear: {
        backgroundColor: '#ff4444',
        paddingVertical: 12,
        borderRadius: 25,
        flex: 1,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        elevation: 3,
    },
    btnText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 14,
    }
});