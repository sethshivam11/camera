import { View, Text } from "react-native";
import React from "react";
import { CameraMode, CameraType, CameraView, FlashMode } from "expo-camera";
import { useIsFocused } from "@react-navigation/native";

const MainCamera = ({
  zoom,
  mode,
  flash,
  timer,
  facing,
  cameraRef,
  recordingStarted,
  timeoutRef,
}: {
  zoom: number;
  mode: CameraMode;
  timer: number;
  flash: FlashMode;
  facing: CameraType;
  cameraRef: React.RefObject<CameraView | null>;
  recordingStarted: boolean;
  timeoutRef: number | null;
}) => {
  const formatRecordingTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const padded = (num: number) => String(num).padStart(2, "0");

    if (hours > 0) {
      return `${padded(hours)}:${padded(minutes)}:${padded(seconds)}`;
    } else {
      return `${padded(minutes)}:${padded(seconds)}`;
    }
  };
  const isFocused = useIsFocused();

  return (
    <View className="flex-1 bg-black">
      {isFocused && (
        <CameraView
          ref={cameraRef}
          style={{ flex: 1, width: "100%" }}
          flash={mode === "picture" ? flash : "off"}
          facing={facing}
          mode={mode}
          zoom={zoom}
          videoQuality="1080p"
          enableTorch={mode === "video" && flash === "on"}
        />
      )}
      {timer > 0 && mode === "picture" && timeoutRef && (
        <View className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <Text className="text-[150px] font-light tracking-tighter text-white text-center">
            {timer}
          </Text>
        </View>
      )}
      {recordingStarted && (
        <View className="absolute left-1/2 -translate-x-1/2 bottom-4 bg-transparent/30 rounded-full py-2 px-4">
          <Text className="text-white">{formatRecordingTime(timer)}</Text>
        </View>
      )}
    </View>
  );
};

export default MainCamera;
