import { View, Text, Button, Image, Alert } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { useRef, useState } from "react";
import * as ImagePicker from "expo-image-picker";

export default function Camera() {
  const cameraRef = useRef(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [photo, setPhoto] = useState("");
  const [facing, setFacing] = useState("back");
  const [img, setImg] = useState(null);

  const captureImage = async () => {
    if (!permission?.granted) {
      await requestPermission();
      return;
    }

    const capturedPhoto = await cameraRef.current.takePictureAsync();
    console.log(capturedPhoto);
    setPhoto(capturedPhoto.uri);
  };

  const imgPicker = async () => {
    const permissionResult =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permissionResult.granted) {
      Alert("Permission required");
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ["images", "videos"],
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });
    console.log(result);
    if (!result.canceled) {
      setImg(result.assets[0].uri);
    }
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "white",
      }}
    >
      <CameraView
        ref={cameraRef}
        style={{ flex: 1, width: "100%" }}
        facing={facing}
      />
      <Button title="Capture Image" onPress={captureImage} />
      <Button
        title="flip camera"
        onPress={() => setFacing(facing === "back" ? "front" : "back")}
      />
      <Button title="Choose image from gallary" onPress={imgPicker} />
      <Image source={{ uri: photo }} style={{ height: 200, width: 200 }} />
      <Image source={{ uri: img }} style={{ height: 200, width: 200 }} />
    </View>
  );
}
