import React, { forwardRef, useImperativeHandle, useRef, useState, useEffect } from 'react';
import {
  Text,
  TextInput as RNTextInput,
  TextInputProps,
  StyleSheet,
  View,
  Animated,
  Easing,
} from 'react-native';

export type FloatingLabelTextInputHandle = {
  focus: () => void;
  blur: () => void;
  clear: () => void;
  getValue: () => string;
  setValue: (v: string) => void;
};

type Props = TextInputProps & {
  label: string;
  required?: boolean;
  error?: string;
  containerStyle?: View['props']['style'];
  leftComponent?: React.ReactNode;
  rightComponent?: React.ReactNode;
};

const FloatingLabelTextInput = forwardRef<FloatingLabelTextInputHandle, Props>(
  (
    {
      label,
      required,
      error,
      containerStyle,
      style,
      leftComponent,
      rightComponent,
      value,
      defaultValue,
      ...rest
    },
    ref
  ) => {
    const innerRef = useRef<RNTextInput>(null);
    const valueRef = useRef(value ?? defaultValue ?? '');
    const [isFocused, setIsFocused] = useState(false);

    const animatedLabel = useRef(new Animated.Value(0)).current;

    // Khởi tạo trạng thái label (nếu có value sẵn thì label ở trên)
    useEffect(() => {
      if (valueRef.current) {
        animatedLabel.setValue(1);
      }
    }, []);

    useImperativeHandle(ref, () => ({
      focus: () => innerRef.current?.focus(),
      blur: () => innerRef.current?.blur(),
      clear: () => {
        innerRef.current?.clear();
        valueRef.current = '';
        animateLabelDown();
      },
      getValue: () => String(valueRef.current),
      setValue: (v: string) => {
        valueRef.current = v;
        innerRef.current?.setNativeProps({ text: v });
        if (v) animateLabelUp();
        else animateLabelDown();
      },
    }));

    const animateLabelUp = () => {
      Animated.timing(animatedLabel, {
        toValue: 1,
        duration: 150,
        easing: Easing.linear,
        useNativeDriver: false,
      }).start();
    };

    const animateLabelDown = () => {
      Animated.timing(animatedLabel, {
        toValue: 0,
        duration: 150,
        easing: Easing.linear,
        useNativeDriver: false,
      }).start();
    };

    const labelStyle = {
      position: 'absolute' as const,
      left: leftComponent ? 36 : 8,
      top: animatedLabel.interpolate({
        inputRange: [0, 1],
        outputRange: [14, -6],
      }),
      fontSize: animatedLabel.interpolate({
        inputRange: [0, 1],
        outputRange: [16, 12],
      }),
      color: isFocused ? '#6200ee' : '#999',
      backgroundColor: 'white',
      paddingHorizontal: 2,
    };

    return (
      <View style={containerStyle}>
        <View style={[styles.inputContainer, error && styles.inputError]}>
          {leftComponent && <View style={styles.side}>{leftComponent}</View>}

          <View style={{ flex: 1, justifyContent: 'center' }}>
            <Animated.Text style={labelStyle}>
              {label}
              {required && <Text style={{ color: 'red' }}> *</Text>}
            </Animated.Text>
            <RNTextInput
              ref={innerRef}
              style={[styles.input, style]}
              value={value}
              defaultValue={defaultValue}
              onFocus={() => {
                setIsFocused(true);
                animateLabelUp();
              }}
              onBlur={() => {
                setIsFocused(false);
                if (!valueRef.current) animateLabelDown();
              }}
              onChangeText={(t) => {
                valueRef.current = t;
                rest.onChangeText?.(t);
              }}
              {...rest}
            />
          </View>

          {rightComponent && <View style={styles.side}>{rightComponent}</View>}
        </View>

        {error ? <Text style={styles.errorText}>{error}</Text> : null}
      </View>
    );
  }
);

export default FloatingLabelTextInput;

const styles = StyleSheet.create({
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 8,
    height: 56,
  },
  inputError: {
    borderColor: 'red',
  },
  side: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
  },
  errorText: {
    color: 'red',
    fontSize: 12,
    marginTop: 4,
  },
});
