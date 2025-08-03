import { View, Image, Text, StatusBar } from "react-native";
import { useLocalSearchParams } from "expo-router";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { SafeAreaView } from "react-native-safe-area-context";

const PhotoPreview = () => {
  const { uri } = useLocalSearchParams();

  if (!uri || typeof uri !== "string") {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <FontAwesome name="warning" size={24} color="black" />
        <Text className="text-white">Cannot find Image</Text>
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-black items-center justify-center">
      <StatusBar backgroundColor="black" hidden={false} />
      <Image
        source={{ uri: uri || "" }}
        className="flex-1 w-full"
        resizeMode="contain"
      />
    </SafeAreaView>
  );
};

export default PhotoPreview;
