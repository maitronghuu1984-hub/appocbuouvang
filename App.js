import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { extendTheme, NativeBaseProvider } from "native-base";
import React from "react";
import { HomeScreen } from "./src/screen/Home";
import { HeatmapScreen } from "./src/screen/Heatmap";
import { MapScreen } from "./src/screen/Map";
import LienheScreen from "./src/screen/Lienhe";




// Define the config
const config = {
  useSystemColorMode: false,
  initialColorMode: "light",
};
const Stack = createNativeStackNavigator();

// extend the theme
export const theme = extendTheme({ config });

export default function App() {
  return (
    <NativeBaseProvider theme={theme}>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
          }}
          initialRouteName="Home"
        >
          <Stack.Screen
            name="Home"
            component={HomeScreen}
            options={{
              headerShown: false,
            }}
          />

          <Stack.Screen name="Heatmap" component={HeatmapScreen} />
          <Stack.Screen name="Map" component={MapScreen} />
          <Stack.Screen name="Lienhe" component={LienheScreen} />



        </Stack.Navigator>
      </NavigationContainer>
    </NativeBaseProvider>
  );
}
