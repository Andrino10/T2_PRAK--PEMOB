import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Import Screens
import HomeScreen from "../screens/HomeScreen";
import CourseSummaryScreen from "../screens/CourseSummaryScreen";
import MeetingScreen from "../screens/MeetingScreen";
import ScheduleScreen from "../screens/ScheduleScreen";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator
      initialRouteName="Home"
      screenOptions={{
        headerStyle: {
          backgroundColor: "#FFFFFF",
        },
        headerShadowVisible: true,
        headerTintColor: "#4F46E5",
        headerTitleStyle: {
          fontWeight: "800",
          fontSize: 16,
          color: "#1F2937",
        },
        headerTitleAlign: "center",
        contentStyle: {
          backgroundColor: "#F3F4F6", // Light grey app background
        },
      }}
    >
      <Stack.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ title: "Sistem Jadwal Kuliah" }}
      />
      <Stack.Screen 
        name="CourseSummary" 
        component={CourseSummaryScreen} 
        options={{ title: "Ringkasan Mata Kuliah" }}
      />
      <Stack.Screen 
        name="Meeting" 
        component={MeetingScreen} 
        options={{ title: "Daftar Pertemuan" }}
      />
      <Stack.Screen 
        name="Schedule" 
        component={ScheduleScreen} 
        options={{ title: "Jadwal Kuliah" }}
      />
    </Stack.Navigator>
  );
}
