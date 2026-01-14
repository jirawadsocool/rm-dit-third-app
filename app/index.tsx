import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

export default function Index() {
  return (
    <View style={style.mainContainer}>
      <Text style={style.wth}>
        Welcome to thailand
      </Text>
      <Text style={[{fontSize: 20 ,} , style.txtWel, style.txtBold]}>
        Welcome to SAU
        </Text>
      <Text style={[{ fontSize: 15 , } , style.txtWel]}>
        Welcome to DTI
        </Text>
        <Link href={"/signin"} style={{
          backgroundColor: "#38dcea",
          paddingHorizontal: 40,
          paddingVertical: 20,
          borderRadius: 10,
          color: "#ffffff",
          fontWeight: "bold",
        }}> Open Signin 
        </Link>
    </View>
  );
}

//--------------------------------
//rnstyle

const style = StyleSheet.create({
  txtBold: {
    fontWeight: "bold",
  },
  txtWel:{
    color: "#330dff", textDecorationLine: "underline"
  },
  mainContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
  },
  wth: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#ff4800",
  },
});
