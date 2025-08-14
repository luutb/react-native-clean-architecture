import React from 'react';
import {
  TouchableOpacity,
  Text,
  ViewStyle,
  TextStyle,
  GestureResponderEvent,
} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { BaseButtonProps } from './types';


const BaseButton: React.FC<BaseButtonProps> = ({
  title,
  type = 'contained',
  onPress,
  style,
  textStyle,
  disabled = false,
}) => {
  const theme = useSelector((state: RootState) => state.app.theme);

  const backgroundColor = () => {
    if (type === 'contained') return theme.colors.primary;
    if (type === 'outline' || type === 'text') return 'transparent';
    return theme.colors.primary;
  };

  const borderStyle = () => {
    if (type === 'outline') {
      return { borderWidth: 1, borderColor: theme.colors.primary };
    }
    return {};
  };

  const textColor = () => {
    if (type === 'contained') return theme.colors.text;
    if (type === 'outline' || type === 'text') return theme.colors.primary;
    return theme.colors.primary;
  };

  const containerStyle: ViewStyle[] = [
    {
      paddingVertical: theme.spacing(1.5),
      paddingHorizontal: theme.spacing(3),
      borderRadius: theme.radius.md,
      backgroundColor: backgroundColor(),
      alignItems: 'center',
      justifyContent: 'center',
    },
    borderStyle(),
    disabled ? { opacity: 0.6 } : {},
    ...(Array.isArray(style) ? style : [style]).filter(Boolean) as ViewStyle[],
  ];

  const textStyles: TextStyle[] = [
    theme.typography.caption,
    { color: textColor() },
    ...(Array.isArray(textStyle) ? textStyle : [textStyle]).filter(Boolean) as TextStyle[],
  ];

  return (
    <TouchableOpacity
      onPress={onPress}
      style={containerStyle}
      activeOpacity={0.8}
      disabled={disabled}
    >
      <Text style={textStyles}>{title}</Text>
    </TouchableOpacity>
  );
};

export default BaseButton;
