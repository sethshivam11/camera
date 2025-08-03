import { View, StatusBar, Text } from "react-native";
import { useVideoPlayer, VideoView } from "expo-video";
import { useLocalSearchParams } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import FontAwesome from "@expo/vector-icons/FontAwesome";

const VideoPreview = () => {
  const { uri } = useLocalSearchParams();

  if (!uri || typeof uri !== "string") {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <FontAwesome name="warning" size={24} color="black" />
        <Text className="text-white">Cannot find Video</Text>
      </View>
    );
  }

  const player = useVideoPlayer(uri, (player) => {
    player.loop = false;
    player.play();
  });

  return (
    <SafeAreaView className="flex-1 bg-black items-center justify-center">
      <StatusBar backgroundColor="black" hidden={false} />
      <VideoView
        player={player}
        allowsFullscreen={false}
        allowsPictureInPicture={false}
        nativeControls
        contentFit="contain"
        style={{
          width: "100%",
          height: "100%",
          flex: 1,
        }}
      />
    </SafeAreaView>
  );
};

export default VideoPreview;
