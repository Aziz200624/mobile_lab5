import { Pressable, Text } from "react-native";

export default function CartButton() {
  return (
    <Pressable>
      {({ pressed }) => (
        <Text
          style={{ opacity: pressed ? 0.5 : 1 }}
          className="text-slate-900 text-lg font-quicksand"
        >
          Cart
        </Text>
      )}
    </Pressable>
  );
}

