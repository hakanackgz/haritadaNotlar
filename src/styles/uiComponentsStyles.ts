import { StyleSheet } from 'react-native';
import Colors from '../theme/colors';

const appInputStyle = StyleSheet.create({
  container: { margin: 10 },
  input: {
    fontSize: 18,
    backgroundColor: Colors.INPUTCOLOR,
    borderWidth: 1,
    borderColor: Colors.BORDERCOLOR,
    paddingHorizontal: 10,
    paddingVertical: 10,
    marginVertical: 10,
    borderRadius: 10,
  },
  label: {
    fontSize: 18,
    fontWeight: '500',
  },
});

const appButtonStyle = StyleSheet.create({
  container: {
    margin: 10,
    backgroundColor: Colors.GREENSOFT,
    padding:10,
    borderRadius:10,
    justifyContent:"center",
    alignItems:"center",
    paddingVertical:15
  },
  button: {},
  title: {
    fontSize: 18,
    fontWeight: '500',
    color:Colors.WHITE
  },
});
export { appInputStyle, appButtonStyle };
