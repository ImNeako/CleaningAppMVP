import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveClients = async (clients) => {
  try {
    const jsonValue = JSON.stringify(clients);
    await AsyncStorage.setItem("@clients", jsonValue);
  } catch (e) {
    console.error("Error saving clients:", e);
  }
};

export const loadClients = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem("@clients");
    return jsonValue != null ? JSON.parse(jsonValue) : [];
  } catch (e) {
    console.error("Error loading clients:", e);
    return [];
  }
};
