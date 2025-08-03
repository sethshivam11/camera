import { View, Text, TouchableOpacity } from "react-native";
import React from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import { CameraMode, FlashMode } from "expo-camera";

const Header = ({
  mode,
  timer,
  flashMode,
  setTimer,
  setFlashMode,
  recordingStarted,
  disabled = false,
}: {
  mode: CameraMode;
  timer: number;
  flashMode: FlashMode;
  recordingStarted: boolean;
  setFlashMode: (mode: FlashMode) => void;
  setTimer: (timer: number) => void;
  disabled?: boolean;
}) => {
  return (
    <View className="flex-row w-full items-center justify-between gap-2 bg-black p-4">
      <TouchableOpacity
        activeOpacity={0.8}
        className="disabled:opacity-50"
        disabled={recordingStarted || disabled}
        onPress={() => setFlashMode(flashMode === "on" ? "off" : "on")}
      >
        {flashMode === "on" ? (
          <Ionicons name="flash" size={24} color="white" />
        ) : (
          <Ionicons name="flash-off" size={24} color="white" />
        )}
      </TouchableOpacity>
      <TouchableOpacity
        className={`w-8 justify-center disabled:opacity-50 ${mode === "video" ? "invisible" : "visible"}`}
        onPress={() =>
          setTimer(timer === 0 ? 3 : timer === 5 ? 10 : timer === 10 ? 0 : 5)
        }
        disabled={recordingStarted || disabled}
        activeOpacity={0.8}
      >
        {timer ? (
          <Text className="text-white text-center">{timer}s</Text>
        ) : (
          <Ionicons name="time-outline" size={24} color="white" />
        )}
      </TouchableOpacity>
    </View>
  );
};

export default Header;
