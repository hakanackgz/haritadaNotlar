import React from 'react';
import { View, Text, StyleSheet} from 'react-native';
import { RouteType } from '../routes/RouteType';
type Props = RouteType<'customCallout'>;

const CustomCallout: React.FC<Props> = marker => {
  return (
    <View style={styles.container}>
      <Text style={{ fontSize: 30 }}>{marker?.title}</Text>
      <Text style={{ fontSize: 30 }}>{marker?.description}</Text>
      <Text style={{ fontSize: 30 }}>{marker?.not}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 300,
    height: 200,
  },
});

export default CustomCallout;
