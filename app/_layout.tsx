import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      {/* 1. หน้า Index */}
      <Stack.Screen
        name="index"
        options={{
          title : "หน้าหลัก",
          headerTitleAlign: "center",
          headerStyle: { backgroundColor: "#ffffff" },
          headerTitleStyle: { color: "white" },
        }}
      />

      {/* 2. หน้า Signin (รวม options ไว้ที่เดียว) */}
      <Stack.Screen 
        name="signin" 
        options={{
          headerBackButtonDisplayMode: "minimal", //เพื่อซ่อนข้อความบนปุ่มย้อนกลับ ของ ios
          //headerShown: false, การกำหนดให้ซ่อนส่วนของ header
          title: "SIGN IN DTI-SAU",
        }} 
      />

      {/* 3. หน้า Signup */}
      <Stack.Screen name="signup" options={{ title: "สมัครสมาชิก" }} />
    </Stack>
  );
}