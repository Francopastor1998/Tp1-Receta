import React from "react";
import { StyleSheet, View } from "react-native";
import MyText from "./ui/MyText";

function Ingredientes() {
  return (
    <>
      <View style={styles.section}>
        <MyText size="small" text="5 ingredientes básicos para una empanada de carne" />
        <MyText size="small" text="Carne picada (vacuna)" />
        <MyText size="small" text="Cebolla" />
        <MyText size="small" text="Morrón (pimiento rojo o verde)" />
        <MyText size="small" text="Huevo duro" />
        <MyText size="small" text="Aceitunas" />
      </View>
    </>
  );
}

export default Ingredientes;
const styles = StyleSheet.create({
  section: {
    marginBottom: 20,
  },

});











