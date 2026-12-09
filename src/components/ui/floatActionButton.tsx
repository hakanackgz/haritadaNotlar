import React from 'react'
import { TouchableOpacity, Text, StyleSheet } from 'react-native'
import { RouteType } from '../routes/RouteType'

type Props = RouteType<'floatActionButton'>

const FloatActionButton: React.FC<Props> = ({onClick,icon,style}) => {
    return (
        <TouchableOpacity  onPress={onClick} style={[styles.container,style]}>
            {icon}
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    container: {
    backgroundColor:"white",
    width:60,
    height:60,
    position:"absolute",
    justifyContent:"center",
    alignItems:"center",
    borderRadius:100

    },
})

export default FloatActionButton
