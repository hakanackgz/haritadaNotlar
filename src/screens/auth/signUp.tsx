import React,{useState} from 'react';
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
type Props = RouteType<'signIn'>;

const SignUp: React.FC<Props> = ({ navigation, route }) => {
  const insets = useSafeAreaInsets();
const [loading,setLoading]=useState(false)
  const addUserInfo = async userInfo => {
    await firestore()
      .collection(Collections.USERS)
      .doc(userInfo.uid)
      .set(userInfo)
      .then(() => {
        console.log('Kullacı bilgisi eklendi');
      })
      .catch(err=>console.log("hata",err))
      .finally(()=>setLoading(false))
  };
  const createUser = async values => {
    setLoading(true)
    await createUserWithEmailAndPassword(
      getAuth(),
      values.email,
      values.password,
    )
      .then(data => {
        const userInfo = { ...values, uid: data.user.uid };
        addUserInfo(userInfo);
      })
      .catch(err => {
        console.log('hata', err);
        setLoading(false)
      })
  };
  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: Colors.WHITE }}>
        <View
          style={[
            defaultScreenStyles.container,
            {paddingBottom: insets.bottom },
          ]}
        >
          <Formik
            initialValues={{
              email: 'test@gmail.com',
              password: '1234qwer',
              name: 'Test',
              surname: 'Kullanıcı',
              phone: '054411212121',
              adress: 'İzmir Konak',
              birthDate: '20 Ocak 1999',
            }}
            onSubmit={values => createUser(values)}
          >
            {({ handleChange, handleBlur, handleSubmit, values }) => (
              <ScrollView>
                <AppInput
                  onChangeText={handleChange('name')}
                  onBlur={handleBlur('name')}
                  value={values.name}
                  placeholder="Adıızı giriniz"
                  label="Ad"
                />
                <AppInput
                  onChangeText={handleChange('surname')}
                  onBlur={handleBlur('surname')}
                  value={values.surname}
                  placeholder="Soyadınızı giriniz"
                  label="Soyadı"
                />
                <AppInput
                  onChangeText={handleChange('phone')}
                  onBlur={handleBlur('phone')}
                  value={values.phone}
                  placeholder="Telefon numaranızı giriniz"
                  label="Telefon Numarası"
                />
                <AppInput
                  onChangeText={handleChange('adress')}
                  onBlur={handleBlur('adress')}
                  value={values.adress}
                  placeholder="Adresinizi giriniz"
                  label="Adres"
                />
                <AppInput
                  onChangeText={handleChange('birthDate')}
                  onBlur={handleBlur('birthDate')}
                  value={values.birthDate}
                  placeholder="Doğum tarihinizi giriniz"
                  label="Doğum Tarihi"
                />
                <AppInput
                  onChangeText={handleChange('email')}
                  onBlur={handleBlur('email')}
                  value={values.email}
                  placeholder="E-posta giriniz"
                  label="E-posta"
                />
                <AppInput
                  onChangeText={handleChange('password')}
                  onBlur={handleBlur('password')}
                  value={values.password}
                  placeholder="Şifre giriniiz"
                  label="Şifre"
                />
                <AppButton
                pending={loading}
                  onPress={handleSubmit}
                  title="Kayıt Ol"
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

export default SignUp;
