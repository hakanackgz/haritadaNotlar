import React from 'react'
import { View, StyleSheet, ActivityIndicator } from 'react-native'
import { RouteType } from '../routes/RouteType'
import Colors from '../../theme/colors'

type Props = RouteType<'spinner'>

const Spinner: React.FC<Props> = ({ navigation, route }) => {
    return (
        <View style={styles.container}>
            <ActivityIndicator size={"large"} color={Colors.GREENSOFT}/>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
    },
})

export default Spinner
