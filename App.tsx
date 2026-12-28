
import React, { useState } from "react";
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  StatusBar,
} from "react-native";

type Role = "Passenger" | "Driver";
type Vehicle = "Tuk Tuk" | "Car" | "Bike";

export default function App() {
  const [role, setRole] = useState<Role>("Passenger");
  const [vehicle, setVehicle] = useState<Vehicle>("Tuk Tuk");
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [message, setMessage] = useState("");

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.logo}>
          GO RIDE <Text style={styles.green}>LANKA</Text>
        </Text>
        <Text style={styles.tagline}>YOUR RIDE. YOUR LANKA.</Text>

        <View style={styles.card}>
          <Text style={styles.heading}>Welcome to GO RIDE LANKA</Text>
          <Text style={styles.subtitle}>
            Choose how you want to use the app.
          </Text>

          <View style={styles.row}>
            {(["Passenger", "Driver"] as Role[]).map((item) => (
              <TouchableOpacity
                key={item}
                style={[
                  styles.roleButton,
                  role === item && styles.selected,
                ]}
                onPress={() => {
                  setRole(item);
                  setMessage("");
                }}
              >
                <Text style={styles.buttonText}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {role === "Passenger" ? (
          <View style={styles.card}>
            <Text style={styles.heading}>Book Your Ride</Text>

            <TextInput
              style={styles.input}
              placeholder="Pickup location"
              placeholderTextColor="#999"
              value={pickup}
              onChangeText={setPickup}
            />

            <TextInput
              style={styles.input}
              placeholder="Destination"
              placeholderTextColor="#999"
              value={destination}
              onChangeText={setDestination}
            />

            <Text style={styles.subtitle}>Choose your vehicle</Text>

            <View style={styles.row}>
              {(["Tuk Tuk", "Car", "Bike"] as Vehicle[]).map((item) => (
                <TouchableOpacity
                  key={item}
                  style={[
                    styles.vehicleButton,
                    vehicle === item && styles.selected,
                  ]}
                  onPress={() => setVehicle(item)}
                >
                  <Text style={styles.buttonText}>{item}</Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={styles.bookButton}
              onPress={() => {
                if (!pickup.trim() || !destination.trim()) {
                  setMessage("Please enter both locations.");
                } else {
                  setMessage(
                    `${vehicle} request created for demo: ${pickup} to ${destination}.`
                  );
                }
              }}
            >
              <Text style={styles.bookText}>BOOK YOUR RIDE</Text>
            </TouchableOpacity>

            <Text style={styles.message}>{message}</Text>
          </View>
        ) : (
          <View style={styles.card}>
            <Text style={styles.heading}>Driver Dashboard</Text>
            <Text style={styles.subtitle}>
              Welcome, Driver! This is a demo dashboard.
            </Text>
            <Text style={styles.message}>
              Real ride requests will be connected in a future version.
            </Text>
          </View>
        )}

        <Text style={styles.footer}>GO RIDE LANKA • DEMO VERSION 1.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#07130F" },
  content: { padding: 20, paddingTop: 45 },
  logo: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "900",
    textAlign: "center",
  },
  green: { color: "#38D996" },
  tagline: {
    color: "#38D996",
    textAlign: "center",
    letterSpacing: 3,
    marginTop: 8,
    marginBottom: 30,
    fontSize: 11,
  },
  card: {
    backgroundColor: "#14251E",
    padding: 20,
    borderRadius: 18,
    marginBottom: 20,
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subtitle: { color: "#A8B9AF", marginBottom: 15 },
  row: { flexDirection: "row", gap: 8, marginVertical: 12 },
  roleButton: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    backgroundColor: "#263B31",
    alignItems: "center",
  },
  vehicleButton: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#263B31",
    alignItems: "center",
  },
  selected: { backgroundColor: "#168B60" },
  buttonText: { color: "#FFFFFF", fontWeight: "bold" },
  input: {
    backgroundColor: "#FFFFFF",
    color: "#111111",
    padding: 15,
    borderRadius: 10,
    marginVertical: 8,
    fontSize: 15,
  },
  bookButton: {
    backgroundColor: "#38D996",
    padding: 17,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 20,
  },
  bookText: { color: "#07130F", fontWeight: "900" },
  message: { color: "#38D996", marginTop: 15, lineHeight: 22 },
  footer: {
    color: "#71877A",
    textAlign: "center",
    fontSize: 11,
    marginVertical: 25,
  },
});

