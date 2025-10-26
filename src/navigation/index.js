// 🧠 index.js
// Exports DrawerNavigator and StackNavigator from one place.
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import DrawerNavigator from "./DrawerNavigator";

const Navigation = () => (
  <NavigationContainer>
    <DrawerNavigator />
  </NavigationContainer>
);

export default Navigation;
