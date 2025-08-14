export interface BaseTextInputHandle{
  focus: () => void;
  blur: () => void;
  clear: () => void;
  getValue: () => string;
  setValue: (v: string) => void;
};