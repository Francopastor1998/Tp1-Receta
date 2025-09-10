import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import MyText from "./MyText";

export default function LikeButton() {
  const [isLiked, setIsLiked] = useState(false);
  const [likes, setLikes] = useState(0);

  const handlePress = () => {
    if (!isLiked) {           // ✅ Solo suma si no está likeado
      setIsLiked(true);
      setLikes(likes + 1);
    }
  };

  return (
    <View style={styles.container}>
      <MyText size="medium" text={"¿Te gustó? ¡Likeanos!"} />
      
      <TouchableOpacity onPress={handlePress} style={styles.button}>
        <Text style={{ color: isLiked ? "green" : "black", fontSize: 18 }}>
          {isLiked ? "Liked ✅" : "Like 👍"}
        </Text>
      </TouchableOpacity>

      <Text style={styles.counter}>{likes} likes</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "column",
    padding: 5,
    alignItems: "center",
    borderRadius: 8,
  },
  button: {
    padding: 10,
    borderRadius:10,
    backgroundColor:"white",
  },
  counter: {
    marginTop: 10,
    fontSize: 20,
  },
});
