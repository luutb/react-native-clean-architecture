import { StyleProp, TextStyle } from "react-native";
import { RootState } from "../../store";

type TextVariant = 'title' | 'subtitle' | 'body' | 'caption';
export type ColorName = keyof ReturnType<
  () => RootState['app']['theme']['colors']
>;

export interface BaseTextProps {
  text: string;
  variant?: TextVariant;
  style?: StyleProp<TextStyle>;
  color?: ColorName | string;
  numberOfLines?: number;
  ellipsis?: boolean;
}
