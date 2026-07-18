import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as Location from "expo-location";
import * as Clipboard from "expo-clipboard";
import AppHeader from "../components/AppHeader";

export default function LocationScreen() {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  const getCurrentLocation = async () => {
    try {
      setLoading(true);

      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        Alert.alert(
          "Permission Denied",
          "Location permission is required."
        );
        return;
      }

      const currentLocation =
        await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

      setLocation(currentLocation.coords);
    } catch (error) {
      Alert.alert("Error", "Unable to fetch location.");
    } finally {
      setLoading(false);
    }
  };

  const copyLocation = async () => {
    if (!location) return;

    const text = `Latitude: ${location.latitude}
Longitude: ${location.longitude}`;

    await Clipboard.setStringAsync(text);

    Alert.alert(
      "Copied",
      "Location copied to clipboard successfully."
    );
  };

  useEffect(() => {
    getCurrentLocation();
  }, []);

  return (
    <View style={styles.container}>
      <AppHeader title="Current Location" />

      <View style={styles.content}>
        {loading ? (
          <ActivityIndicator size="large" color="#2563EB" />
        ) : location ? (
          <>
            <Text style={styles.label}>Latitude</Text>
            <Text style={styles.value}>
              {location.latitude}
            </Text>

            <Text style={styles.label}>Longitude</Text>
            <Text style={styles.value}>
              {location.longitude}
            </Text>

            <Text style={styles.label}>Accuracy</Text>
            <Text style={styles.value}>
              {location.accuracy.toFixed(2)} meters
            </Text>

            <Pressable
              style={styles.button}
              onPress={getCurrentLocation}
            >
              <Text style={styles.buttonText}>
                Refresh Location
              </Text>
            </Pressable>

            <Pressable
              style={[
                styles.button,
                { backgroundColor: "#16A34A" },
              ]}
              onPress={copyLocation}
            >
              <Text style={styles.buttonText}>
                Copy Location
              </Text>
            </Pressable>
          </>
        ) : (
          <Text>No location found.</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  content: {
    flex: 1,
    justifyContent: "center",
    padding: 20,
  },

  label: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 15,
  },

  value: {
    fontSize: 16,
    color: "#555",
    marginTop: 5,
  },

  button: {
    backgroundColor: "#2563EB",
    padding: 15,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});