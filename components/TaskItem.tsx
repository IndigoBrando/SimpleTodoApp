import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Task } from '../app/(tabs)/index';


interface TaskItemProps {
  task: Task;
  toggleDone: (id: string) => void;
  deleteTask: (id: string) => void;
}

export default function TaskItem({ task, toggleDone, deleteTask }: TaskItemProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => toggleDone(task.id)} style={{ flex: 1 }}>
        <Text style={[styles.text, task.done && styles.done]}>{task.text}</Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => deleteTask(task.id)}>
        <Text style={styles.delete}>❌</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12, marginBottom: 10, backgroundColor: '#fff', borderRadius: 8, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 4, elevation: 2 },
  text: { fontSize: 16, color: '#333' },
  done: { textDecorationLine: 'line-through', color: '#888' },
  delete: { color: 'red', fontWeight: 'bold', fontSize: 18 },
});
