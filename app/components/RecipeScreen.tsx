import React from "react";
import { StyleSheet, View } from "react-native";
import Ingredientes from "./Ingredientes";
import Preparacion from "./Praparacion";
import Imagen, { imageStyles } from "./ui/Imagen";
import LikeButton from "./ui/LikeButton";
import MyText from "./ui/MyText";


export default function RecipeScreen() {
  return (
    <View style={styles.container}>
      {/* Imagen principal */}
      <Imagen
        href={
          "https://images.pexels.com/photos/8279636/pexels-photo-8279636.jpeg"
        }
        style={imageStyles.headerImage}
      />

      {/* Título */}
      <MyText size="large" text="Empanadas de Carne" />
      <MyText size="medium" text="BIEN Argentas" />

      {/* Ingredientes */}
      <Ingredientes />

      {/* Preparación */}
      <Preparacion />
    
      {/* Boton de Like */}
      <LikeButton />

      {/* Imagen final */}
      <Imagen
        href={
          "https://images.pexels.com/photos/8279713/pexels-photo-8279713.jpeg"
        }
        style={imageStyles.footerImage}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#d2f5ddff",
    paddingHorizontal: 16,
    gap:10,
  },
});
