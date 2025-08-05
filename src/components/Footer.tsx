import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import Feather from "@expo/vector-icons/Feather";
import { CameraMode } from "expo-camera";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Zoom from "./Zoom";
import { router } from "expo-router";

const Footer = ({
  zoom,
  mode,
  recording,
  recordingStarted,
  setZoom,
  setMode,
  handleClickPhoto,
  toggleRecording,
  toggleCamera,
  togglePlayPause,
  recent,
  canPause,
  disabled = false,
}: {
  mode: CameraMode;
  zoom: number;
  recording: boolean;
  recordingStarted: boolean;
  setZoom: (zoom: number) => void;
  setMode: (mode: CameraMode) => void;
  handleClickPhoto: () => void;
  toggleRecording: () => void;
  toggleCamera: () => void;
  togglePlayPause: () => void;
  recent: { uri: string | null; isVideo: boolean };
  canPause: boolean;
  disabled?: boolean;
}) => {
  return (
    <View className="w-full gap-2 items-center justify-between p-4 bg-black">
      <Zoom zoom={zoom} setZoom={setZoom} disabled={disabled} />
      <View className="flex-row items-center justify-center gap-2 px-4">
        <TouchableOpacity
          className={`${mode === "picture" ? "bg-gray-800" : ""} py-2 px-4 rounded-full group`}
          onPress={() => setMode("picture")}
          disabled={recordingStarted || disabled}
          activeOpacity={0.8}
        >
          <Text className="text-white group-disabled:text-gray-400">Photo</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className={`${mode === "video" ? "bg-gray-800" : ""} py-2 px-4 rounded-full group`}
          onPress={() => setMode("video")}
          disabled={recordingStarted || disabled}
          activeOpacity={0.8}
        >
          <Text className="text-white group-disabled:text-gray-400">Video</Text>
        </TouchableOpacity>
      </View>
      <View className="flex-row items-center justify-around w-full gap-2 p-4 pb-8">
        {recordingStarted ? (
          <TouchableOpacity
            className={`w-12 h-12 rounded-full justify-center items-center ${canPause ? "visible" : "invisible"}`}
            onPress={togglePlayPause}
            activeOpacity={0.8}
            disabled={disabled}
          >
            {recording ? (
              <FontAwesome6 name="pause" size={24} color="white" />
            ) : (
              <FontAwesome6 name="play" size={24} color="white" />
            )}
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            onPress={() =>
              recent.uri
                ? router.push({
                    pathname: recent.isVideo ? "../video" : "../photo",
                    params: { uri: encodeURIComponent(recent.uri || "") },
                  })
                : null
            }
            disabled={disabled || !recent.uri}
            activeOpacity={0.8}
          >
            {recent.uri ? (
              <Image
                source={{ uri: recent.uri || "" }}
                className="w-12 h-12 rounded-full"
              />
            ) : (
              <View className="w-12 h-12 bg-black rounded-full" />
            )}
          </TouchableOpacity>
        )}
        {mode === "picture" ? (
          <TouchableOpacity
            className="border-2 border-white p-1 rounded-full disabled:opacity-50"
            onPress={handleClickPhoto}
            activeOpacity={0.8}
            disabled={disabled}
          >
            <View className="bg-white w-16 h-16 rounded-full" />
          </TouchableOpacity>
        ) : (
          <View className="border-2 border-black rounded-full p-1 bg-white">
            <TouchableOpacity
              className="w-16 h-16 rounded-full items-center justify-center"
              activeOpacity={0.8}
              disabled={disabled}
              onPress={toggleRecording}
            >
              <View
                className={`${recordingStarted ? "bg-white" : "bg-red-500"} w-full h-full rounded-full items-center justify-center`}
              >
                {recordingStarted && (
                  <View className="bg-red-500 rounded w-6 h-6" />
                )}
              </View>
            </TouchableOpacity>
          </View>
        )}
        <TouchableOpacity
          className="bg-gray-800 p-2 w-[36px] h-[36px] justify-center items-center rounded-full disabled:opacity-50"
          onPress={toggleCamera}
          activeOpacity={0.8}
          disabled={recordingStarted || disabled}
        >
          <Feather name="refresh-cw" size={20} color="white" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default Footer;
