//rnfs
import { Image } from "expo-image";
import { Link } from "expo-router";
import React from "react";
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity
} from "react-native";

export default function signin() {
  return (
    <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
      <Image
        source={require("../assets/images/sigin.png")}
        style={{ width: 150, height: 150, marginTop: 100, marginBottom: 50 }}
      />
      <Text style={{ fontSize: 20 }}>เช้าใช้งานระบบ</Text>
      <TextInput
        placeholder="Username"
        style={{
          width: 300,
          height: 50,
          borderWidth: 1,
          borderRadius: 5,
          marginTop: 10,
          marginBottom: 10,
          paddingHorizontal: 10,
        }}
      />
      <TextInput
        placeholder="Password"
        secureTextEntry={true}
        style={{
          width: 300,
          height: 50,
          borderWidth: 1,
          borderRadius: 5,
          paddingHorizontal: 10,
          marginBottom: 10,
        }}
      />
      <TouchableOpacity
        style={{
          backgroundColor: "#38dcea",
          paddingHorizontal: 128,
          paddingVertical: 20,
          borderRadius: 10,
        }}
      >
        Sign In
      </TouchableOpacity>
      <TouchableOpacity>
                    <Link href="/signiup" style={{ color: '#0000ff', marginTop: 20 }}>
                        Do not have account, Signup
                    </Link>
                </TouchableOpacity>
    </ScrollView>
  );
}

//---------------------------------

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
  },
  Image: {
    width: 150,
    height: 150,
    marginTop: 100,
    marginBottom: 50,
  },
});
