import React, { useState } from 'react';
import {
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Alert,
  Modal,
  TextInput,
} from 'react-native';

const TaskItem = ({ task, onToggleComplete, onDelete, onEdit }) => {
  const [showTimeModal, setShowTimeModal] = useState(false);
  const [timeSpent, setTimeSpent] = useState('');
  const [timeError, setTimeError] = useState('');

  const handleToggleComplete = () => {
    if (!task.completed) {
      // Show modal to enter time when marking as complete
      setShowTimeModal(true);
    } else {
      // Unmarking as complete
      onToggleComplete(task.id);
    }
  };

  const handleTimeSubmit = () => {
    const time = parseFloat(timeSpent);
    
    if (!timeSpent.trim()) {
      setTimeError('Please enter time spent');
      return;
    }
    
    if (isNaN(time) || time <= 0) {
      setTimeError('Please enter a valid positive number');
      return;
    }

    if (time > 1000) {
      setTimeError('Time seems too large. Please enter a reasonable value');
      return;
    }

    onToggleComplete(task.id, time);
    setShowTimeModal(false);
    setTimeSpent('');
    setTimeError('');
  };

  const handleCancelTime = () => {
    setShowTimeModal(false);
    setTimeSpent('');
    setTimeError('');
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => onDelete(task.id) },
      ]
    );
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  return (
    <>
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.checkbox}
          onPress={handleToggleComplete}
        >
          <View style={[styles.checkboxInner, task.completed && styles.checkboxChecked]}>
            {task.completed && <Text style={styles.checkmark}>✓</Text>}
          </View>
        </TouchableOpacity>

        <View style={styles.content}>
          <Text style={[styles.title, task.completed && styles.titleCompleted]}>
            {task.title}
          </Text>
          <View style={styles.metadata}>
            <Text style={styles.metadataText}>
              Created: {formatDate(task.createdAt)}
            </Text>
            {task.completed && task.timeSpent && (
              <Text style={styles.metadataText}>
                • Time spent: {task.timeSpent}h
              </Text>
            )}
          </View>
        </View>

        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.actionButton, styles.editButton]}
            onPress={() => onEdit(task)}
            disabled={task.completed}
          >
            <Text style={styles.actionButtonText}>Edit</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.actionButton, styles.deleteButton]}
            onPress={handleDelete}
          >
            <Text style={styles.actionButtonText}>Delete</Text>
          </TouchableOpacity>
        </View>
      </View>

      <Modal
        visible={showTimeModal}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCancelTime}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Task Completed!</Text>
            <Text style={styles.modalSubtitle}>How much time did you spend?</Text>
            
            <TextInput
              style={[styles.modalInput, timeError ? styles.modalInputError : null]}
              placeholder="Enter hours (e.g., 2.5)"
              placeholderTextColor="#9ca3af"
              keyboardType="decimal-pad"
              value={timeSpent}
              onChangeText={(text) => {
                setTimeSpent(text);
                setTimeError('');
              }}
              onSubmitEditing={handleTimeSubmit}
              autoFocus
            />
            
            {timeError ? <Text style={styles.modalError}>{timeError}</Text> : null}
            
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalCancelButton]}
                onPress={handleCancelTime}
              >
                <Text style={styles.modalButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalSubmitButton]}
                onPress={handleTimeSubmit}
              >
                <Text style={styles.modalButtonText}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  checkbox: {
    marginRight: 12,
  },
  checkboxInner: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#667eea',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#667eea',
  },
  checkmark: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    marginRight: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 4,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: '#9ca3af',
  },
  metadata: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  metadataText: {
    fontSize: 12,
    color: '#6b7280',
  },
  actions: {
    flexDirection: 'column',
    gap: 6,
  },
  actionButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
    minWidth: 60,
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: '#3b82f6',
  },
  deleteButton: {
    backgroundColor: '#ef4444',
  },
  actionButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    padding: 24,
    width: '100%',
    maxWidth: 400,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  modalSubtitle: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 20,
    textAlign: 'center',
  },
  modalInput: {
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    backgroundColor: '#f9fafb',
    marginBottom: 12,
  },
  modalInputError: {
    borderColor: '#ef4444',
  },
  modalError: {
    color: '#ef4444',
    fontSize: 14,
    marginBottom: 12,
  },
  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  modalCancelButton: {
    backgroundColor: '#6b7280',
  },
  modalSubmitButton: {
    backgroundColor: '#667eea',
  },
  modalButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default TaskItem;
