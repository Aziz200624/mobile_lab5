import clsx from "clsx";
import { FlatList, Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { offers } from "../../constants";
import CartButton from "../../components/CartButton";

export default function Index() {
  return (
    <SafeAreaView className="flex-1 bg-orange-300/90">
      <View className="flex-row items-center justify-between px-4 py-4">
        <Text className="text-3xl text-slate-900 font-quicksand" accessibilityRole="header">
          Offers
        </Text>
        <CartButton />
      </View>

      <FlatList
        data={offers}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 24 }}
        ItemSeparatorComponent={() => <View className="h-4" />}
        renderItem={({ item, index }) => {
          const isEven = index % 2 === 0;

          return (
            <Pressable android_ripple={{ color: "#ccc" }}>
              {({ pressed }) => (
                <View className="offer-card">
                  <View
                    className={clsx("flex-row items-center gap-4", isEven ? "flex-row-reverse" : "flex-row")}
                  >
                    <View className="w-36 h-36 rounded-2xl overflow-hidden bg-white/40">
                      <Image
                        source={item.image}
                        className="w-full h-full"
                        resizeMode="cover"
                      />
                    </View>

                    <View className="flex-1">
                      <Text
                        className="text-slate-900 text-2xl font-quicksand font-semibold"
                        style={{ opacity: pressed ? 0.5 : 1 }}
                      >
                        {item.title}
                      </Text>
                      <Text className="text-slate-700 text-lg font-quicksand">
                        {item.subtitle}
                      </Text>
                    </View>
                  </View>
                </View>
              )}
            </Pressable>
          );
        }}
      />
    </SafeAreaView>
  );
}
