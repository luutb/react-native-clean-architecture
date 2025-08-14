import { GestureResponderEvent, StyleProp, TextStyle, ViewStyle } from "react-native";

type ButtonType = 'contained' | 'outline' | 'text';

export interface BaseButtonProps {
  title: string;
  type?: ButtonType;
  onPress?: (event: GestureResponderEvent) => void;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
  disabled?: boolean;
}
