import React from "react";
import { StyleSheet, View } from "react-native";
import MyText from "./ui/MyText";

function Preparacion() {
  return (
    <>
      <View style={styles.section}>
        <MyText size="small" text="PREPARACION"/>
        <MyText size="small" text=" 1. Rehogar el relleno: sofreí cebolla y morrón en un poco de aceite hasta que estén tiernos." />
        <MyText size="small" text="2. Agregar la carne: sumá la carne picada, sal, pimienta y condimentos (pimentón, comino, ají molido). Cociná hasta que se dore." />
        <MyText size="small" text="3. Incorporar extras: añadí huevo duro picado y aceitunas en rodajas al relleno ya cocido. Dejá enfriar." />
        <MyText size="small" text="4. Armar las empanadas: colocá una cucharada de relleno en cada disco de masa, cerrá haciendo el repulgue (o con un tenedor)." />
        <MyText size="small" text="5. Cocinar: horneá a 200 °C unos 15–20 minutos (hasta doradas) o freí en aceite caliente hasta que queden crocantes." />
        
      </View>
    </>
  );
}

export default Preparacion;
const styles = StyleSheet.create({
  section: {
    marginBottom: 20,
  },

});











