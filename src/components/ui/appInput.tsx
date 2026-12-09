import React from 'react'
import { View, Text, TextInput } from 'react-native'
import { RouteType } from '../routes/RouteType'
import { appInputStyle } from '../../styles/uiComponentsStyles'

type Props = RouteType<'appInput'>

const AppInput: React.FC<Props> = (props) => {
    const {label}=props
    return (
        <View style={appInputStyle.container}>
            <Text style={appInputStyle.label}>{label}</Text>
            <TextInput {...props} style={appInputStyle.input}/>
        </View>
    )
}
export default AppInput
