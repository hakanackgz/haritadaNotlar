import React from 'react';
import {
  SafeAreaView,
  Text,
  StyleSheet,
  Pressable,
  View,
  Image,
} from 'react-native';
import { RouteType } from '../routes/RouteType';
import { Edit, Edit2, ProfileCircle } from 'iconsax-react-nativejs';
import firestore from '@react-native-firebase/firestore';
import Colors from '../../theme/colors';
import ImagePicker from 'react-native-image-crop-picker';
import Collections from '../../utils/collections';
import { useAppDispatch, useAppSelector } from '../../hooks';
type Props = RouteType<'avatar'>;

const Avatar: React.FC<Props> = ({ image,updateUser }) => {
  const { userUid } = useAppSelector(state => state.auth);
  const dispatch=useAppDispatch()
  const selactImageOnGalery = () => {
    ImagePicker.openPicker({
      width: 300,
      height: 400,
      cropping: true,
        mediaType: 'photo',
      includeBase64: true,
    }).then(image => {
      console.log(image.data)
        const data = `data:${image.mime};base64,${image.data}`;
      updatePhoto(data);
    });
  };
  const selactImageOnCamera = () => {
    ImagePicker.openCamera({
      width: 300,
      height: 400,
      cropping: true,
      mediaType: 'photo',
      includeBase64: true,
    }).then(image => {
      const data = `data:${image.mime};base64,${image.data}`;
      updatePhoto(data);
    });
  };
  const updatePhoto = async image => {
    firestore()
      .collection(Collections.USERS)
      .doc(userUid)
      .update({ profileImage: image })
      .then(()=>{
      updateUser()
      })
  };
  return (
    <Pressable onPress={selactImageOnGalery} style={styles.container}>
      {image ? (
        <Image
          source={{ uri: image }}
          style={{ width: 130, height: 130, borderRadius: 100 }}
        />
      ) : (
        <ProfileCircle size={150} variant="Bold" color={Colors.GRAY} />
      )}

      <View
        style={{
          position: 'absolute',
          bottom: 0,
          right: 0,
          backgroundColor: Colors.GREENSOFT,
          borderRadius: 100,
          padding: 5,
        }}
      >
        <Edit2 color={Colors.WHITE} />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {},
});

export default Avatar;
