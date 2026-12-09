import React from 'react';
import { SafeAreaView, Text, StyleSheet, View, Image } from 'react-native';
import { RouteType } from '../routes/RouteType';

type Props = RouteType<'customMarker'>;

const CustomMarker: React.FC<Props> = marker => {
  console.log('marker', marker);
  return (
    <View style={styles.container}>
    { marker?.userImage && <Image style={styles.image} source={{ uri: marker?.userImage }} />}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#37d67a',
    width: 40,
    height: 40,
    borderRadius: 100,
  },
  image: { width: 35, height: 35 ,borderRadius:100},
});

export default CustomMarker;
