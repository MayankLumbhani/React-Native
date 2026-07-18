import { ScrollView, StyleSheet, Text, View } from "react-native";
import AppHeader from "../../components/AppHeader";
import QuickActionCard from "../../components/QuickActionCard";
import RecentSurveyCard from "../../components/RecentSurveyCard";
import { router } from "expo-router";

export default function Dashboard() {
  return (
    <ScrollView style={styles.container}>
      <AppHeader title="Smart Field Survey" />

      <View style={styles.content}>
        <Text style={styles.welcome}>Welcome 👋</Text>

        <View style={styles.card}>
          <Text style={styles.heading}>Student Details</Text>
          <Text>Name: Your Name</Text>
          <Text>Enrollment: 123456789</Text>
          <Text>Course: BCA</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>Today's Survey Count</Text>
          <Text style={styles.count}>05</Text>
        </View>

        <Text style={styles.sectionTitle}>Quick Actions</Text>

        <View style={styles.actionContainer}>
          <QuickActionCard
            title="Survey"
            icon="document-text"
            onPress={() => router.push("/(tabs)/survey")}
          />

          <QuickActionCard
            title="Camera"
            icon="camera"
            onPress={() => router.push("/camera")}
          />

          <QuickActionCard
            title="Location"
            icon="location"
            onPress={() => router.push("/location")}
          />

          <QuickActionCard
            title="Contacts"
            icon="people"
            onPress={() => router.push("/contacts")}
          />
        </View>

        <RecentSurveyCard
          siteName="ABC Construction"
          clientName="XYZ Pvt Ltd"
          priority="High"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  content: {
    padding: 20,
  },
  welcome: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 3,
  },
  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
  },
  count: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#2563EB",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
  },
  actionContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
  },
});