import React from 'react'
import { Text, StyleSheet, ActivityIndicator } from 'react-native'
import { RouteType } from '../routes/RouteType'
import Colors from '../../theme/colors'
import { SafeAreaView } from 'react-native-safe-area-context'

type Props = RouteType<'loadingData'>

const LoadingData: React.FC<Props> = ({ navigation, route }) => {
    return (
        <SafeAreaView style={styles.container}>
            <ActivityIndicator size={"large"} color={Colors.GREENSOFT}/>
            <Text style={{ fontSize: 18,marginTop:15 }}> Veriler Yükleniyor ... </Text>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
        backgroundColor:Colors.WHITE
    },
})

export default LoadingData
