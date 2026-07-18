import { useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Image,
  Alert,
  ActivityIndicator,
} from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import AppHeader from "../components/AppHeader";

export default function CameraScreen() {
  const cameraRef = useRef(null);

  const [permission, requestPermission] = useCameraPermissions();

  const [photo, setPhoto] = useState(null);
  const [captureTime, setCaptureTime] = useState("");
  const [showCamera, setShowCamera] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!permission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <AppHeader title="Camera" />

        <View style={styles.center}>
          <Text style={styles.permissionText}>
            Camera permission is required.
          </Text>

          <Pressable
            style={styles.button}
            onPress={requestPermission}
          >
            <Text style={styles.buttonText}>
              Grant Camera Permission
            </Text>
          </Pressable>
        </View>
      </View>
    );
  }

  const openCamera = () => {
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setShowCamera(true);
    }, 500);
  };

  const takePicture = async () => {
    try {
      if (!cameraRef.current) return;

      const result = await cameraRef.current.takePictureAsync();

      setPhoto(result.uri);
      setCaptureTime(new Date().toLocaleString());
      setShowCamera(false);

      Alert.alert("Success", "Photo captured successfully.");
    } catch (error) {
      Alert.alert("Error", "Failed to capture photo.");
    }
  };

  const deletePhoto = () => {
    Alert.alert(
      "Delete Photo",
      "Are you sure you want to delete this photo?",
      [
        {
          text: "Cancel",
          style: "cancel",
        },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            setPhoto(null);
            setCaptureTime("");
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <AppHeader title="Camera" />

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563EB" />
          <Text style={{ marginTop: 10 }}>Opening Camera...</Text>
        </View>
      ) : showCamera ? (
        <>
          <CameraView
            ref={cameraRef}
            style={styles.camera}
            facing="back"
          />

          <Pressable
            style={styles.captureButton}
            onPress={takePicture}
          >
            <Text style={styles.buttonText}>
              Capture Photo
            </Text>
          </Pressable>
        </>
      ) : (
        <View style={styles.center}>
          {photo ? (
            <>
              <Image
                source={{ uri: photo }}
                style={styles.image}
              />

              <Text style={styles.time}>
                Captured On
              </Text>

              <Text style={styles.date}>
                {captureTime}
              </Text>

              <Pressable
                style={styles.button}
                onPress={openCamera}
              >
                <Text style={styles.buttonText}>
                  Retake Photo
                </Text>
              </Pressable>

              <Pressable
                style={[styles.button, styles.deleteButton]}
                onPress={deletePhoto}
              >
                <Text style={styles.buttonText}>
                  Delete Photo
                </Text>
              </Pressable>
            </>
          ) : (
            <Pressable
              style={styles.button}
              onPress={openCamera}
            >
              <Text style={styles.buttonText}>
                Open Camera
              </Text>
            </Pressable>
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  camera: {
    flex: 1,
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  permissionText: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: "center",
  },

  image: {
    width: 300,
    height: 400,
    borderRadius: 12,
    marginBottom: 20,
  },

  time: {
    fontSize: 17,
    fontWeight: "bold",
  },

  date: {
    fontSize: 15,
    color: "#666",
    marginBottom: 20,
    marginTop: 5,
  },

  button: {
    backgroundColor: "#2563EB",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    width: 220,
    alignItems: "center",
    marginTop: 10,
  },

  captureButton: {
    backgroundColor: "#2563EB",
    padding: 18,
    alignItems: "center",
  },

  deleteButton: {
    backgroundColor: "#DC2626",
  },

  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});