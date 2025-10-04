import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Button, FlatList, StyleSheet } from "react-native";
import axios from "axios";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [text, setText] = useState("");

  // ⚠️ IMPORTANT: If running on phone, change "localhost" to your PC IP
  const backendUrl = "http://localhost:5000";

  // fetch tasks when app loads
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      const res = await axios.get(`${backendUrl}/tasks`);
      setTasks(res.data);
    } catch (err) {
      console.log("Error fetching tasks:", err.message);
    }
  };

  const addTask = async () => {
    if (!text) return;
    const res = await axios.post(`${backendUrl}/tasks`, { text });
    setTasks([...tasks, res.data]);
    setText("");
  };

  const deleteTask = async (id) => {
    await axios.delete(`${backendUrl}/tasks/${id}`);
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📝 To-Do List</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter a task"
        value={text}
        onChangeText={setText}
      />
      <Button title="Add Task" onPress={addTask} />

      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.task}>
            <Text>{item.text}</Text>
            <Button title="❌" onPress={() => deleteTask(item.id)} />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, marginTop: 50 },
  heading: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  input: { borderWidth: 1, padding: 10, marginBottom: 10 },
  task: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 10,
    borderBottomWidth: 1
  }
});
