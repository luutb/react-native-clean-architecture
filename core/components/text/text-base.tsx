import React from 'react';
import { Text as RNText, StyleProp, TextStyle } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import { BaseTextProps, ColorName } from './types';


const BaseText: React.FC<BaseTextProps> = ({
  text,
  variant = 'body',
  style,
  color = 'text',
  numberOfLines,
  ellipsis,
}) => {
  const theme = useSelector((state: RootState) => state.app.theme);

  const resolveColor = () => {
    if (color in theme.colors) {
      return theme.colors[color as ColorName];
    }
    return color;
  };

  return (
    <RNText
      style={[
        theme.typography[variant],
        { color: resolveColor() },
        style,
      ]}
      numberOfLines={ellipsis ? (numberOfLines || 1) : numberOfLines}
      ellipsizeMode={ellipsis ? 'tail' : 'clip'}
    >
      {text}
    </RNText>
  );
};

export default BaseText;
