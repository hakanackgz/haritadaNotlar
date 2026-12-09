import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Alert, StatusBar } from 'react-native';
import MapView, { Marker, Callout, PROVIDER_GOOGLE } from 'react-native-maps';
import Geolocation from '@react-native-community/geolocation';
import CustomMarker from '../../components/map/customMarker';
import CustomCallout from '../../components/map/customCallout';
import FloatActionButton from '../../components/ui/floatActionButton';
import { SafeAreaView } from 'react-native-safe-area-context';
import AppRoutesName from '../../utils/routes';
import firestore from '@react-native-firebase/firestore';
import Collections from '../../utils/collections';
import { Add, Map1 } from 'iconsax-react-nativejs';
import Colors from '../../theme/colors';

const Map: React.FC = ({ navigation }) => {
  const [cordinate, setCordinate] = useState(null);
  const [selectedLocation, setLocation] = useState(null);
  const [mapType, setMapType] = useState('standard');
  const [notes, setNotes] = useState([]);
  const getCurrentPosition = () => {
    Geolocation.getCurrentPosition(
      pos => {
        console.log('user location', pos);
        setCordinate(pos.coords);
      },
      error => console.log('GetCurrentPosition Error', JSON.stringify(error)),
      { enableHighAccuracy: true },
    );
  };
  const getNotes = () => {
    const subscriber = firestore()
      .collection(Collections.NOTLAR)
      .onSnapshot(querSnapsshot => {
        const list = [];
        querSnapsshot.forEach(documentSnapshot => {
          list.push({
            id: documentSnapshot.id,
            ...documentSnapshot.data(),
          });
          console.log('notlar', list);
          setNotes(list);
        });
      });
    return subscriber;
  };
  useEffect(() => {
    getCurrentPosition();
    getNotes();
  }, []);

  const changeMapType = () => {
    switch (mapType) {
      case 'standard':
        setMapType('satellite');
        break;
      case 'satellite':
        setMapType('terrain');

        break;

      default:
        setMapType('standard');
        break;
    }
  };
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor={'white'} />
      {cordinate && (
        <MapView
          onPress={e => setLocation(e.nativeEvent.coordinate)}
          showsTraffic
          loadingEnabled
          showsUserLocation
          userLocationAnnotationTitle="Konumum"
          mapType={mapType}
          zoomControlEnabled
          provider={PROVIDER_GOOGLE}
          style={styles.map}
          initialRegion={{
            latitude: cordinate?.latitude,
            longitude: cordinate?.longitude,
            latitudeDelta: 0.3,
            longitudeDelta: 0.3,
          }}
        >
          {notes?.map((marker, index) => (
            <Marker
              key={index}
              title={marker.title}
              description={marker.description}
              coordinate={marker.coordinate}
            >
              <CustomMarker {...marker} />
              <Callout
                onPress={() => navigation.navigate(AppRoutesName.NOTDETAIL)}
              />
            </Marker>
          ))}
          {selectedLocation && (
            <Marker
              title="Seçilen Nokta"
              description="Bu bölgeye not eklenecek"
              coordinate={selectedLocation}
            />
          )}
        </MapView>
      )}
      <FloatActionButton
        style={{
          top: 10,
          left: 10,
        }}
        icon={<Map1 size={30} color={Colors.GREENSOFT} />}
        onClick={changeMapType}
      />
      {selectedLocation && (
        <FloatActionButton
          style={{
            bottom: 50,
            left: 10,
            backgroundColor: Colors.GREENSOFT,
          }}
          icon={<Add size={40} color={Colors.WHITE} />}
          onClick={() =>
            navigation.navigate(AppRoutesName.ADDNOTE, {
              selectedLocation: selectedLocation,
            })
          }
        />
      )}
    </View>
  );
};
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    ...StyleSheet.absoluteFill,
    flex: 1,
  },
});
export default Map;
