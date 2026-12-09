import React, { useEffect, useState } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Map from '../screens/map';
import AppRoutesName from '../utils/routes';
import NoteDetail from '../screens/note/noteDetail';
import SignIn from '../screens/auth/signIn';
import SignUp from '../screens/auth/signUp';
import { useAppDispatch, useAppSelector } from '../hooks';
import { getAuth, onAuthStateChanged } from '@react-native-firebase/auth';
import { userLogin } from '../store/slice/authSlice';
import LoadingData from '../screens/app/loadingData';
import { TouchableOpacity } from 'react-native';
import Colors from '../theme/colors';
import { useNavigation } from '@react-navigation/native';
import Profile from '../screens/profile';
import { Profile as ProfileIcon } from 'iconsax-react-nativejs';
import AddNote from '../screens/note/addNote';
import Collections from '../utils/collections';
import { setUserInfo } from '../store/slice/profileSlice';
import firestore from '@react-native-firebase/firestore';
const RootNavigator: React.FC = () => {
  const navigation=useNavigation()
  const [initializing, setInitializing] = useState(true);
  const Stack = createNativeStackNavigator();
  const { isLogin } = useAppSelector(state => state.auth);
  const dispatch = useAppDispatch();
    const getUserInfo = async (userUid) => {
    try {
      const user = await firestore()
        .collection(Collections.USERS)
        .doc(userUid)
        .get();
      if (user.data()) dispatch(setUserInfo(user.data()));
      console.log(user.data());
    } catch (error) {
      console.log('hata', error);
    }
  };
  function handleAuthStateChanged(user) {
    if (user) {
      dispatch(userLogin(user.uid));
      getUserInfo(user.uid)
    }
    if (initializing) setInitializing(false);
  }
  useEffect(() => {
    const subscriber = onAuthStateChanged(getAuth(), handleAuthStateChanged);
    return subscriber;
    // unsubscribe on unmount
  }, []);
  if (initializing) return <LoadingData />;
  null;
  return (
    <Stack.Navigator
      screenOptions={{
        headerTitleAlign: 'center',
        headerShadowVisible: false,
      }}
    >
      {isLogin ? (
        <Stack.Group>
          <Stack.Screen
            options={{
              headerShown: true,
              headerRight: () => (
                <TouchableOpacity
                onPress={()=>navigation.navigate(AppRoutesName.PROFILE)}
                >
                  <ProfileIcon size="32" color={Colors.BLACK} />
                </TouchableOpacity>
              ),
            }}
            name={AppRoutesName.MAP}
            component={Map}
          />
          <Stack.Screen name={AppRoutesName.NOTDETAIL} component={NoteDetail} />
          <Stack.Screen name={AppRoutesName.PROFILE} component={Profile} />
          <Stack.Screen name={AppRoutesName.ADDNOTE} component={AddNote} />
        </Stack.Group>
      ) : (
        <Stack.Group>
          <Stack.Screen name={AppRoutesName.SIGNIN} component={SignIn} />
          <Stack.Screen name={AppRoutesName.SIGNUP} component={SignUp} />
        </Stack.Group>
      )}
    </Stack.Navigator>
  );
};

export default RootNavigator;
