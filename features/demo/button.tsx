import { View } from "react-native";
import { Button } from "../../core/components";

export default function DemoButton() {
  return (
    <View style={{ padding: 16 }}>
      <Button title="Primary" onPress={() => {}} />

      <Button
        title="With Left Icon"
        // leftIcon={<Ionicons name="add" size={20} color="white" />}
        style={{ marginTop: 8 }}
      />

      <Button
        title="Outline"
        type="outline"
        // rightIcon={<Ionicons name="arrow-forward" size={20} color="#6200ee" />}
        style={{ marginTop: 8 }}
      />
    </View>
  );
}