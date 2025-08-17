import React, { useState } from 'react';
import { Alert, Button, StyleSheet, TextInput, View } from 'react-native';

interface AddTaskProps {
  addTask: (text: string) => void;
}

export default function AddTask({ addTask }: AddTaskProps) {
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (text.trim() === '') {
      Alert.alert('Please enter a task');
      return;
    }
    addTask(text);
    setText('');
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter a new task..."
        value={text}
        onChangeText={setText}
      />
      <Button title="Add" onPress={handleAdd} color="#4CAF50" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', marginBottom: 20 },
  input: { flex: 1, borderWidth: 1, borderColor: '#ccc', padding: 12, marginRight: 10, borderRadius: 8, backgroundColor: '#fff' },
});
