import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { saveClients } from "../utils/storage";

export default function ClientDetailsScreen({ route, navigation }) {
  const { client, clients, setClients } = route.params;

  const [name, setName] = useState(client.name);
  const [lastCleaned, setLastCleaned] = useState(client.lastCleaned || "");
  const [notes, setNotes] = useState(client.notes || "");

  const handleSave = async () => {
    const updatedClients = clients.map((c) =>
      c.id === client.id ? { ...c, name, lastCleaned, notes } : c
    );
    setClients(updatedClients);
    await saveClients(updatedClients);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Edit Client</Text>

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Client Name"
      />
      <TextInput
        style={styles.input}
        value={lastCleaned}
        onChangeText={setLastCleaned}
        placeholder="Last Cleaned (YYYY-MM-DD)"
      />
      <TextInput
        style={[styles.input, { height: 100 }]}
        value={notes}
        onChangeText={setNotes}
        placeholder="Notes"
        multiline
      />

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#f9f9f9",
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  saveButton: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  saveText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
});
