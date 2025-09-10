import { StatusBar } from "expo-status-bar";
import React from "react";
import { ScrollView } from "react-native";
import RecipeScreen from "./components/RecipeScreen";

function _layout() {
  return (
    <>
      <ScrollView>
        <RecipeScreen />
        <StatusBar />
      </ScrollView>
    </>
  );
}

export default _layout;
