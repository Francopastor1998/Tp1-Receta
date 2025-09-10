import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

function MyText({text,size}:{ text:string; size: "small"|"medium"|"large"}) {
  return (
    <View>
        <Text style={styles[size]}>{text}</Text>
    </View>
  )
}

export default MyText

const styles = StyleSheet.create({
  small: {
    fontSize: 14,
  },
  medium: {
    fontSize: 24,
    fontWeight:"bold",
    color: "grey",
    textAlign:"center",
  },
  large: {
    fontSize: 30,
    fontWeight: "bold",
    textAlign:"center"
  },
});