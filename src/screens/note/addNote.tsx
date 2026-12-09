import React, { useState } from 'react';
import { View, ScrollView } from 'react-native';
import {
  getAuth,
  createUserWithEmailAndPassword,
} from '@react-native-firebase/auth';
import firestore from '@react-native-firebase/firestore';
import { RouteType } from '../routes/RouteType';
import defaultScreenStyles from '../../styles/defaultScreenStyles';
import AppInput from '../../components/ui/appInput';
import AppButton from '../../components/ui/appButton';
import Colors from '../../theme/colors';
import { Formik } from 'formik';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Collections from '../../utils/collections';
import { useAppSelector } from '../../hooks';
type Props = RouteType<'signIn'>;

const AddNote: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
  const {userUid}=useAppSelector(state=>state.auth)
  const {profileInfo}=useAppSelector(state=>state.profile)
  const [loading, setLoading] = useState(false);
  const selectedLocation=route.params.selectedLocation

  const createNot = async values => {
    console.log(values)
    setLoading(true);
    await firestore()
      .collection(Collections.NOTLAR)
      .add(values)
      .then(() => {
        console.log('Not eklendi');
      })
      .catch(err => console.log('hata', err))
      .finally(() => setLoading(false));
  };
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.WHITE }}>
        <View
          style={[
            defaultScreenStyles.container,
            { paddingBottom: insets.bottom },
          ]}
        >
          <Formik
            initialValues={{
              title: '',
              description: '',
              userImage: profileInfo?.profileImage,
              ownerId: userUid,
              coordinate:selectedLocation
            }}
            onSubmit={values => createNot(values)}
          >
            {({ handleChange, handleBlur, handleSubmit, values }) => (
              <ScrollView>
                <AppInput
                  onChangeText={handleChange('title')}
                  onBlur={handleBlur('title')}
                  value={values.title}
                  placeholder="Başlık giriniz"
                  label="Başlık"
                />
                <AppInput
                  onChangeText={handleChange('description')}
                  onBlur={handleBlur('description')}
                  value={values.description}
                  placeholder="Açıklama giriniz"
                  label="Açıklama"
                />
                <AppInput
                  onChangeText={handleChange('note')}
                  onBlur={handleBlur('note')}
                  value={values.note}
                  placeholder="Not giriniz"
                  label="Not"
                />
                <AppButton
                  pending={loading}
                  onPress={handleSubmit}
                  title="Not Ekle"
                  color={Colors.GREENSOFT}
                  content="light"
                />
              </ScrollView>
            )}
          </Formik>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

export default AddNote;
