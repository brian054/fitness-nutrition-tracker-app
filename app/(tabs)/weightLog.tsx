import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useState } from "react";
import { Button, FlatList, StyleSheet, TextInput } from "react-native";

export default function WeightLogScreen() {
  const [weight, setWeight] = useState("");
  const [logs, setLogs] = useState<
    { id: string; value: string; date: string }[]
  >([]);

  const addWeightLog = () => {
    if (!weight) return;

    const newLog = {
      id: Date.now().toString(),
      value: weight,
      date: new Date().toLocaleDateString(),
    };

    setLogs((prev) => [newLog, ...prev]); // newest first
    setWeight(""); // clear input
  };

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">Weight Log</ThemedText>

      <TextInput
        style={styles.input}
        value={weight}
        onChangeText={setWeight}
        placeholder="Enter weight (lbs)"
        placeholderTextColor="#aaa"
        keyboardType="numeric"
        returnKeyType="done"
        onSubmitEditing={addWeightLog} // enter key submits!
      />

      <Button title="Log Weight" onPress={addWeightLog} />

      <FlatList
        style={styles.list}
        data={logs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ThemedText>{`${item.date}: ${item.value} lbs`}</ThemedText>
        )}
      />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
    gap: 20,
    padding: 16,
    paddingTop: 60,
  },
  input: {
    width: "80%",
    height: 50,
    borderColor: "#888",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 18,
    color: "#fff",
    backgroundColor: "#222",
  },
  list: {
    marginTop: 20,
    width: "80%",
  },
});
