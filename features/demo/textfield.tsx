import { Text, TouchableOpacity, View } from "react-native";
import { TextField } from "../../core/components";
import { useRef, useState } from "react";
import { BaseTextInputHandle } from "../../core/components/text-feild/types";

export default function TextFieldDemo() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const inputRef = useRef<BaseTextInputHandle>(null);
    const [showPassword, setShowPassword] = useState(false);
    return (
        <View style={{ padding: 16 }}>
            <TextField
                type="base"
                label="Mật khẩu"
                required
                secureTextEntry={!showPassword}
                rightComponent={
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <Text>Show</Text>
                    </TouchableOpacity>
                }
                error=""
            />
            <TextField
                ref={inputRef}
                type="floating"
                label="Mật khẩu"
                required
                secureTextEntry={!showPassword}
                rightComponent={
                    <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                        <Text>Show</Text>
                    </TouchableOpacity>
                }
                error=""
            />
        </View>
    )
}