import { Pressable, StyleSheet, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function QuickActionCard({
  title,
  icon,
  color = "#2563EB",
  onPress,
}) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <Ionicons name={icon} size={34} color={color} />
      <Text style={styles.title}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    width: "47%",
    paddingVertical: 20,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    marginBottom: 15,
  },
  title: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
});