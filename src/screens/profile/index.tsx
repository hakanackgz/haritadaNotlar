import React, { useEffect, useState } from 'react';
import {
  Text,
  StyleSheet,
  ScrollView,
  View,
  TouchableOpacity,
} from 'react-native';
import { getAuth, signOut } from '@react-native-firebase/auth';
import { useAppDispatch, useAppSelector } from '../../hooks';
import firestore from '@react-native-firebase/firestore';
import Collections from '../../utils/collections';
import { removeProfileData, setUserInfo } from '../../store/slice/profileSlice';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Spinner from '../../components/ui/spinner';
import AppButton from '../../components/ui/appButton';
import Colors from '../../theme/colors';
import { removeAuthData } from '../../store/slice/authSlice';
import Avatar from '../../components/ui/avatar';
import {
  AddCircle,
  ArrowRight2,
  Edit2,
  Logout,
  Profile2User,
  Setting,
} from 'iconsax-react-nativejs';
type Props = RouteType<'index'>;

const Profile: React.FC<Props> = ({ navigation, route }) => {
  const [pending, setPending] = useState(false);
  const { userUid } = useAppSelector(state => state.auth);
  const { profileInfo } = useAppSelector(state => state.profile);
  const dispatch = useAppDispatch();
  const getUserInfo = async () => {
    setPending(true);
    try {
      const user = await firestore()
        .collection(Collections.USERS)
        .doc(userUid)
        .get();
      if (user.data()) dispatch(setUserInfo(user.data()));
      console.log(user.data());
    } catch (error) {
      console.log('hata', error);
    } finally {
      setPending(false);
    }
  };
  const userSignOut = async () => {
    signOut(getAuth()).then(() => {
      console.log('User signed out!');
      dispatch(removeAuthData());
      dispatch(removeProfileData());
    });
  };
  useEffect(() => {
    getUserInfo();
  }, []);
  const menu = [
    // {
    //   id: 1,
    //   title: 'Edit Profile',
    //   onPress: () => console.log('merhaba'),
    //   icon: <Edit2 size={30} color={Colors.GREENSOFT} />,
    // },
    // {
    //   id: 1,
    //   title: 'Add Adress',
    //   onPress: () => console.log('merhaba'),
    //   icon: <AddCircle size={30} color={Colors.GREENSOFT} />,
    // },
    // {
    //   id: 1,
    //   title: 'Settings',
    //   onPress: () => console.log('merhaba'),
    //   icon: <Setting size={30} color={Colors.GREENSOFT} />,
    // },
    // {
    //   id: 1,
    //   title: 'Invite Friend',
    //   onPress: () => console.log('merhaba'),
    //   icon: <Profile2User size={30} color={Colors.GREENSOFT} />,
    // },
    {
      id: 1,
      title: 'Logout',
      onPress: () => userSignOut(),
      icon: <Logout size={30} color={Colors.RED} />,
    },
  ];
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {pending ? (
          <Spinner />
        ) : (
          <ScrollView>
            <View style={{ justifyContent: 'center', alignItems: 'center' }}>
              <Avatar
                updateUser={() => getUserInfo()}
                image={profileInfo?.profileImage}
              />
              <Text
                style={{ fontSize: 18, fontWeight: 'bold', marginVertical: 10 }}
              >
                {profileInfo.name} {profileInfo.surname}
              </Text>
              <Text style={{ fontSize: 18, marginVertical: 10 }}>
                {profileInfo.email}
              </Text>
            </View>
            {menu.map((item, index) => (
              <TouchableOpacity
                onPress={item.onPress}
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  backgroundColor: Colors.WHITE,
                  padding: 10,
                  paddingVertical: 15,
                  borderRadius: 10,
                  marginVertical: 5,
                }}
                key={index}
              >
                {item.icon}
                <View style={{ flex: 1, paddingHorizontal: 10 }}>
                  <Text style={{ fontSize: 18, fontWeight: '500' }}>
                    {item.title}
                  </Text>
                </View>
                <ArrowRight2 size={25} color={Colors.GREENSOFT} />
              </TouchableOpacity>
            ))}
            {/* <AppButton
              onPress={userSignOut}
              title="Çıkış Yap"
              color={Colors.GREENSOFT}
            /> */}
          </ScrollView>
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
});

export default Profile;
