import React from 'react'
import { Image, ImageStyle, StyleSheet } from 'react-native'

function Imagen({ href,style }: { href: string, style: ImageStyle}) {
  return (
    <>
    <Image source={{ uri: href }} style={style} />
    </>
  )
}

export default Imagen

export const imageStyles= StyleSheet.create({
    headerImage: {
    width: "100%",
    height: 200,
    borderRadius: 12,
    marginTop: 16,
  },
  footerImage: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    marginVertical: 20,
  },

})