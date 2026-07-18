import { StyleSheet, Text, View } from "react-native";

export default function RecentSurveyCard({
  siteName,
  clientName,
  priority,
}) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Recent Survey</Text>

      <Text style={styles.text}>
        <Text style={styles.label}>Site:</Text> {siteName}
      </Text>

      <Text style={styles.text}>
        <Text style={styles.label}>Client:</Text> {clientName}
      </Text>

      <Text style={styles.text}>
        <Text style={styles.label}>Priority:</Text> {priority}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    padding: 16,
    borderRadius: 12,
    elevation: 4,
    marginVertical: 10,
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#2563EB",
  },
  label: {
    fontWeight: "bold",
  },
  text: {
    fontSize: 16,
    marginBottom: 6,
    color: "#333",
  },
});