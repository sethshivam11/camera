import { View, Text } from "react-native";
import React from "react";
import Slider from "@react-native-community/slider";

const Zoom = ({
  zoom,
  setZoom,
  disabled = false,
}: {
  zoom: number;
  setZoom: (zoom: number) => void;
  disabled?: boolean;
}) => {
  return (
    <View className="w-1/2">
      <Slider
        value={zoom}
        onValueChange={(value) => setZoom(value)}
        maximumValue={1}
        maximumTrackTintColor="#fff"
        disabled={disabled}
      />
    </View>
  );
};

export default Zoom;
