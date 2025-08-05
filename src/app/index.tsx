import "../global.css";
import {
  CameraMode,
  CameraType,
  CameraView,
  FlashMode,
  useCameraPermissions,
  useMicrophonePermissions,
} from "expo-camera";
import { useEffect, useRef, useState } from "react";
import { AppState, StatusBar, Text, View } from "react-native";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { SafeAreaView } from "react-native-safe-area-context";
import MainCamera from "../components/MainCamera";
import {
  usePermissions,
  createAssetAsync,
  getAlbumAsync,
} from "expo-media-library";
import AntDesign from "@expo/vector-icons/AntDesign";

export default function App() {
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [storagePermission, requestStoragePermission] = usePermissions();
  const [micPermission, requestMicPermission] = useMicrophonePermissions();
  const [facing, setFacing] = useState<CameraType>("back");
  const [flashMode, setFlashMode] = useState<FlashMode>("off");
  const [mode, setMode] = useState<CameraMode>("picture");
  const [timer, setTimer] = useState(0);
  const [recording, setRecording] = useState(false);
  const [recordingStarted, setRecordingStarted] = useState(false);
  const [recent, setRecent] = useState({
    uri: null,
    isVideo: false,
  } as { uri: string | null; isVideo: boolean });
  const [canPause, setCanPause] = useState(false);
  const [zoom, setZoom] = useState(0);
  const cameraRef = useRef<CameraView>(null);
  const intervalRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const appState = useRef(AppState.currentState);

  const saveMedia = async (uri: string) => {
    try {
      const album = await getAlbumAsync("Camera");
      await createAssetAsync(uri, album);
    } catch (error) {
      console.error("Error saving media:", error);
    }
  };

  const takePhoto = async () => {
    if (!cameraRef.current) return;
    try {
      const photo = await cameraRef.current.takePictureAsync({
        quality: 1,
      });
      if (photo && photo.uri) {
        setRecent({ uri: photo.uri, isVideo: false });
        saveMedia(photo.uri);
      }
    } catch (error) {
      console.error(error);
    }
  };

  const handleClickPhoto = async () => {
    if (timeoutRef.current) return;
    if (timer > 0) {
      let countdown = timer;
      intervalRef.current = setInterval(() => {
        countdown -= 1;
        setTimer(countdown);
      }, 1000);
      timeoutRef.current = setTimeout(() => {
        timeoutRef.current = null;
        if (intervalRef.current) clearInterval(intervalRef.current);
        intervalRef.current = null;
        setTimer(0);
        takePhoto();
      }, timer * 1000);
    } else takePhoto();
  };

  const toggleRecording = async () => {
    if (!cameraRef.current) return;
    if (recordingStarted && recording) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
      cameraRef.current.stopRecording();
    } else {
      setTimer(0);
      setRecording(true);
      setRecordingStarted(true);

      if (intervalRef.current) clearTimeout(intervalRef.current);
      intervalRef.current = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);

      const features = cameraRef.current.getSupportedFeatures();
      setCanPause(features.toggleRecordingAsyncAvailable || false);

      cameraRef.current
        .recordAsync()
        .then(async (video) => {
          if (video) {
            setRecent({ uri: video.uri, isVideo: true });
            await saveMedia(video.uri);
          } else console.warn("No video recorded");
        })
        .catch((error) => {
          console.error(error);
        })
        .finally(() => {
          setTimer(0);
          setCanPause(false);
          if (intervalRef.current) clearInterval(intervalRef.current);
          setRecordingStarted(false);
          setRecording(false);
          if (intervalRef.current) clearInterval(intervalRef.current);
          intervalRef.current = null;
        });
    }
  };

  const togglePlayPause = async () => {
    if (!recordingStarted || !cameraRef.current) return;
    await cameraRef.current.toggleRecordingAsync();
    if (recording) {
      setRecording(false);
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    } else {
      setRecording(true);

      if (intervalRef.current) clearTimeout(intervalRef.current);
      intervalRef.current = setInterval(() => {
        setTimer((prev) => prev + 1);
      }, 1000);
    }
  };

  const toggleCamera = () => {
    setFacing((prevFacing) => (prevFacing === "back" ? "front" : "back"));
  };

  useEffect(() => {
    (async () => {
      if (!cameraPermission) await requestCameraPermission();
      if (!storagePermission) await requestStoragePermission();
      if (!micPermission) await requestMicPermission();
    })();

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [cameraPermission, storagePermission]);

  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      async (nextAppState) => {
        if (
          appState.current.match(/active/) &&
          (nextAppState === "background" || nextAppState === "inactive")
        ) {
          if (cameraRef.current && recordingStarted) {
            toggleRecording();
          }
        }

        appState.current = nextAppState;
      }
    );

    return () => subscription.remove();
  }, [recordingStarted]);

  if (!cameraPermission || !storagePermission || !micPermission) {
    return null;
  }

  if (
    !cameraPermission.granted ||
    !storagePermission.granted ||
    !micPermission.granted
  ) {
    return (
      <SafeAreaView className="flex-1 bg-black items-center justify-center">
        <StatusBar backgroundColor="black" hidden />
        <Header
          flashMode={flashMode}
          setFlashMode={setFlashMode}
          timer={timer}
          setTimer={setTimer}
          recordingStarted={recordingStarted}
          mode={mode}
          disabled
        />
        <View className="flex-1 bg-black justify-center items-center px-6 gap-5">
          <AntDesign name="warning" size={60} color="#FFD700" />
          <View className="gap-1">
            <Text className="text-center text-white text-2xl font-bold tracking-tighter">
              Permissions Required
            </Text>
            <Text className="text-white text-center text-sm">
              Please grant required permissions to use the app.
            </Text>
          </View>
        </View>
        <Footer
          mode={mode}
          recording={recording}
          recordingStarted={recordingStarted}
          setMode={setMode}
          handleClickPhoto={handleClickPhoto}
          toggleRecording={toggleRecording}
          togglePlayPause={togglePlayPause}
          toggleCamera={toggleCamera}
          recent={recent}
          zoom={zoom}
          setZoom={setZoom}
          canPause={canPause}
          disabled
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-black">
      <StatusBar backgroundColor="black" hidden />
      <Header
        flashMode={flashMode}
        setFlashMode={setFlashMode}
        timer={timer}
        setTimer={setTimer}
        recordingStarted={recordingStarted}
        mode={mode}
      />
      <MainCamera
        facing={facing}
        flash={flashMode}
        cameraRef={cameraRef}
        recordingStarted={recordingStarted}
        zoom={zoom}
        timer={timer}
        mode={mode}
        timeoutRef={timeoutRef.current}
      />
      <Footer
        mode={mode}
        recording={recording}
        recordingStarted={recordingStarted}
        setMode={setMode}
        handleClickPhoto={handleClickPhoto}
        toggleRecording={toggleRecording}
        togglePlayPause={togglePlayPause}
        toggleCamera={toggleCamera}
        recent={recent}
        zoom={zoom}
        setZoom={setZoom}
        canPause={canPause}
      />
    </SafeAreaView>
  );
}
