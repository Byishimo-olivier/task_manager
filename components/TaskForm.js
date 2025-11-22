import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  TouchableOpacity,
  Text,
  Alert,
} from 'react-native';

const TaskForm = ({ onAddTask, onUpdateTask, editingTask, onCancelEdit }) => {
  const [taskTitle, setTaskTitle] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingTask) {
      setTaskTitle(editingTask.title);
    } else {
      setTaskTitle('');
    }
    setError('');
  }, [editingTask]);

  const handleSubmit = () => {
    if (editingTask) {
      const result = onUpdateTask(editingTask.id, taskTitle);
      if (result.success) {
        setTaskTitle('');
        setError('');
      } else {
        setError(result.error);
      }
    } else {
      const result = onAddTask(taskTitle);
      if (result.success) {
        setTaskTitle('');
        setError('');
      } else {
        setError(result.error);
      }
    }
  };

  const handleCancel = () => {
    setTaskTitle('');
    setError('');
    onCancelEdit();
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, error ? styles.inputError : null]}
          placeholder={editingTask ? "Edit task..." : "Add a new task..."}
          placeholderTextColor="#9ca3af"
          value={taskTitle}
          onChangeText={(text) => {
            setTaskTitle(text);
            setError('');
          }}
          onSubmitEditing={handleSubmit}
          returnKeyType={editingTask ? "done" : "go"}
        />
        <View style={styles.buttonContainer}>
          {editingTask && (
            <TouchableOpacity
              style={[styles.button, styles.cancelButton]}
              onPress={handleCancel}
            >
              <Text style={styles.buttonText}>Cancel</Text>
            </TouchableOpacity>
          )}
          <TouchableOpacity
            style={[styles.button, styles.submitButton]}
            onPress={handleSubmit}
          >
            <Text style={styles.buttonText}>
              {editingTask ? 'Update' : 'Add'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
      {error ? <Text style={styles.errorText}>{error}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  inputContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  input: {
    fontSize: 16,
    marginBottom: 12,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    backgroundColor: '#f9fafb',
  },
  inputError: {
    borderColor: '#ef4444',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButton: {
    backgroundColor: '#667eea',
  },
  cancelButton: {
    backgroundColor: '#6b7280',
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  errorText: {
    color: '#ef4444',
    fontSize: 14,
    marginTop: 8,
    marginLeft: 4,
  },
});

export default TaskForm;
