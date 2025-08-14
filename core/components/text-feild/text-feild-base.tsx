// src/components/BaseTextInput.tsx
import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { TextInput as RNTextInput, TextInputProps, StyleSheet, View, Text } from 'react-native';
import { BaseTextInputHandle } from './types';



type Props = TextInputProps & {
    containerStyle?: View['props']['style'];
    leftComponent?: React.ReactNode;
    rightComponent?: React.ReactNode;
    label?: string;
    required?: boolean;
    error?: string;
};

const BaseTextInput = forwardRef<BaseTextInputHandle, Props>(
    ({ containerStyle, style, leftComponent, rightComponent, label, required, error, ...rest }, ref) => {
        const innerRef = useRef<RNTextInput>(null);
        const valueRef = useRef(rest.defaultValue ?? '');

        useImperativeHandle(ref, () => ({
            focus: () => innerRef.current?.focus(),
            blur: () => innerRef.current?.blur(),
            clear: () => {
                innerRef.current?.clear();
                valueRef.current = '';
            },
            getValue: () => String(valueRef.current),
            setValue: (v: string) => {
                valueRef.current = v;
                innerRef.current?.setNativeProps({ text: v });
            },
        }));


        return (
            <View style={containerStyle}>
                {label && (
                    <Text style={styles.label}>
                        {label}
                        {required && <Text style={styles.required}> *</Text>}
                    </Text>
                )}
                <View style={[styles.inputContainer, error && styles.inputError]}>
                    {leftComponent && <View style={styles.side}>{leftComponent}</View>}
                    <RNTextInput
                        ref={innerRef}
                        style={[styles.input, style]}
                        onChangeText={(t) => {
                            valueRef.current = t;
                            rest.onChangeText?.(t);
                        }}
                        {...rest}
                    />

                    {rightComponent && <View style={styles.side}>{rightComponent}</View>}
                </View>
                {error ? <Text style={styles.errorText}>{error}</Text> : null}
            </View>
        );
    }
);

export default BaseTextInput;

const styles = StyleSheet.create({
    label: {
        fontSize: 14,
        fontWeight: '500',
        marginBottom: 4,
        color: '#333',
    },
    required: {
        color: 'red',
    },
    inputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8,
        paddingHorizontal: 8,
        height: 48,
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
        paddingVertical: 0,
    },
    errorText: {
        color: 'red',
        fontSize: 12,
        marginTop: 4,
    },
});
