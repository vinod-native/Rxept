import React from 'react';
import Icon from 'react-native-vector-icons/Feather';

function AppIcon({ name, size = 18, color = '#111827', style }) {
  return <Icon name={name} size={size} color={color} style={style} />;
}

export default AppIcon;
