import React,{useState} from 'react';
import { View,ScrollView } from 'react-native';
import {
  getAuth,
  signInWithEmailAndPassword,
} from '@react-native-firebase/auth';
import defaultScreenStyles from '../../styles/defaultScreenStyles';
import AppInput from '../../components/ui/appInput';
import AppButton from '../../components/ui/appButton';
import Colors from '../../theme/colors';
import { Formik } from 'formik';
import AppRoutesName from '../../utils/routes';
import { useAppDispatch } from '../../hooks';
import { userLogin } from '../../store/slice/authSlice';

const SignIn: React.FC= ({ navigation, route }) => {
  const dispatch=useAppDispatch()
  const [loading,setLoading]=useState(false)
  const userSignIn = async values => {
      setLoading(true)
  await signInWithEmailAndPassword(getAuth(), values.email, values.password)
      .then((data) => {
        console.log('signed in!');
        dispatch(userLogin(data.user.uid))

      })
      .catch(error => {
        if (error.code === 'auth/invalid-email') {
          console.log('That email address is invalid!');
        }
        if (error.code === 'auth/invalid-credential') {
          console.log('Kullanıcı bilgileri hatalı!');
        }
      })
      .finally(()=>  setLoading(false))
  };

  return (
    <View style={defaultScreenStyles.container}>
      <Formik
        initialValues={{
          email: 'test@gmail.com',
          password: '1234qwer',
        }}
        onSubmit={values => userSignIn(values)}
      >
        {({ handleChange, handleBlur, handleSubmit, values }) => (
          <ScrollView>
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
              title="Giriş Yap"
              color={Colors.GREENSOFT}
              content="light"
            />
            <AppButton
              onPress={() => navigation.navigate(AppRoutesName.SIGNUP)}
              title="Kayıt Ol"
              color={Colors.SOFTGRAY}
              content="dark"
            />
          </ScrollView>
        )}
      </Formik>
    </View>
  );
};

export default SignIn;
