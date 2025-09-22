// Main App
import { Text, View, StyleSheet, ScrollView, Image } from "react-native";
import { NavigationContainer, useNavigation, useRoute } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

// Screen Imports
import HomeScreen from "./Screens/HomeScreen";
import AlertsScreen from "./Screens/AlertsScreen";
import PrepareScreen from "./Screens/PrepareScreen";
import ResourcesScreen from "./Screens/ResourcesScreen";

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          headerShown: true,
          tabBarStyle: {
            borderTopWidth: 1,
            borderTopColor: "#DBDBDB",
            backgroundColor: "#FBFBFE",
            height: 100,
            paddingTop: 10,
          },
          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === "Home") {
              iconName = "home";
            } else if (route.name === "Alerts") {
              iconName = "alert-circle";
            } else if (route.name === "Prepare") {
              iconName = "list";
            } else if (route.name === "Resources") {
              iconName = "book";
            }

            return (
              <Ionicons
                name={iconName}
                size={size}
                color={color}
              />
            );
          },
          tabBarActiveTintColor: "#D20F0F",
          tabBarInactiveTintColor: "gray",
        })}
      >
        <Tab.Screen name="Home" component={HomeScreen} options={{ headerTitleAlign: "center" }} />
        <Tab.Screen name="Alerts" component={AlertsScreen} options={{ headerTitleAlign: "center" }} />
        <Tab.Screen name="Prepare" component={PrepareScreen} options={{ headerTitleAlign: "center" }} />
        <Tab.Screen name="Resources" component={ResourcesScreen} options={{ headerTitleAlign: "center" }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({

});
