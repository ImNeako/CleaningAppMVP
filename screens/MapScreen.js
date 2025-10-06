import React, { useState, useEffect } from "react";
import { View, StyleSheet, TouchableOpacity, Text } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { saveClients, loadClients } from "../utils/storage";

export default function MapScreen({ navigation }) {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    const fetchClients = async () => {
      const saved = await loadClients();
      setClients(saved);
    };
    fetchClients();
  }, []);

  useEffect(() => {
    saveClients(clients);
  }, [clients]);

  const addClient = () => {
    const newClient = {
      id: Date.now(),
      name: "New Client",
      latitude: 37.78825 + Math.random() * 0.01,
      longitude: -122.4324 + Math.random() * 0.01,
      lastCleaned: "N/A",
    };
    setClients([...clients, newClient]);
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: 37.78825,
          longitude: -122.4324,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        {clients.map((client) => (
  <Marker
    key={client.id}
    coordinate={{
      latitude: client.latitude,
      longitude: client.longitude,
    }}
    title={client.name}
    description={`Last cleaned: ${client.lastCleaned}`}
    onPress={() =>
      navigation.navigate("ClientDetails", {
        client,
        clients,
        setClients,
      })
    }
  />
))}

      </MapView>

      <TouchableOpacity style={styles.addButton} onPress={addClient}>
        <Text style={styles.addButtonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  addButton: {
    position: "absolute",
    bottom: 30,
    right: 20,
    backgroundColor: "#007bff",
    borderRadius: 30,
    width: 60,
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
  },
  addButtonText: {
    fontSize: 30,
    color: "#fff",
  },
});
