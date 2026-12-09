import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { RouteType } from '../routes/RouteType';
import { appButtonStyle } from '../../styles/uiComponentsStyles';
import Colors from '../../theme/colors';

type Props = RouteType<'appButton'>;

const AppButton: React.FC<Props> = props => {
  const { title, color, content,pending } = props;
  return (
    <TouchableOpacity
    disabled={pending}
      {...props}
      style={[appButtonStyle.container, { backgroundColor:pending?Colors.SOFTGRAY: color }]}
    >
    {
      pending?
      <ActivityIndicator color={Colors.BLACK}/>
      :
        <Text
        style={[
          appButtonStyle.title,
          { color: content == 'dark' ? Colors.BLACK : Colors.WHITE },
        ]}
      >
        {title}
      </Text>
    }
    </TouchableOpacity>
  );
};

export default AppButton;
