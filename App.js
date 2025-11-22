import React, { useState, useEffect } from 'react';
import { StyleSheet, View, SafeAreaView, StatusBar, ActivityIndicator, Alert } from 'react-native';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import AuthScreen from './components/AuthScreen';
import ApiService from './services/api';
import { authStorage } from './services/authStorage';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    checkAuth();
  }, []);

  // Load tasks when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      loadTasks();
    }
  }, [isAuthenticated]);

  const checkAuth = async () => {
    try {
      const token = await authStorage.getToken();
      const savedUser = await authStorage.getUser();
      
      if (token && savedUser) {
        ApiService.setToken(token);
        setUser(savedUser);
        setIsAuthenticated(true);
      }
    } catch (error) {
      console.error('Auth check error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (formData, isLogin) => {
    try {
      let response;
      if (isLogin) {
        response = await ApiService.login(formData.email, formData.password);
      } else {
        response = await ApiService.register(
          formData.username,
          formData.email,
          formData.password
        );
      }

      await authStorage.saveToken(response.token);
      await authStorage.saveUser(response.user);
      setUser(response.user);
      setIsAuthenticated(true);
    } catch (error) {
      throw error;
    }
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await authStorage.clear();
            ApiService.clearToken();
            setIsAuthenticated(false);
            setUser(null);
            setTasks([]);
          },
        },
      ]
    );
  };

  const loadTasks = async () => {
    try {
      const response = await ApiService.getTasks();
      setTasks(response.tasks);
    } catch (error) {
      console.error('Error loading tasks:', error);
      Alert.alert('Error', 'Failed to load tasks');
    }
  };

  const addTask = async (taskTitle) => {
    if (!taskTitle.trim()) {
      return { success: false, error: 'Task title cannot be empty' };
    }

    try {
      const response = await ApiService.createTask(taskTitle.trim());
      setTasks([response.task, ...tasks]);
      return { success: true };
    } catch (error) {
      console.error('Error adding task:', error);
      return { success: false, error: error.message || 'Failed to add task' };
    }
  };

  const updateTask = async (taskId, updatedTitle) => {
    if (!updatedTitle.trim()) {
      return { success: false, error: 'Task title cannot be empty' };
    }

    try {
      const response = await ApiService.updateTask(taskId, { 
        title: updatedTitle.trim() 
      });
      setTasks(tasks.map(task => 
        task.id === taskId ? response.task : task
      ));
      setEditingTask(null);
      return { success: true };
    } catch (error) {
      console.error('Error updating task:', error);
      return { success: false, error: error.message || 'Failed to update task' };
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await ApiService.deleteTask(taskId);
      setTasks(tasks.filter(task => task.id !== taskId));
      if (editingTask?.id === taskId) {
        setEditingTask(null);
      }
    } catch (error) {
      console.error('Error deleting task:', error);
      Alert.alert('Error', 'Failed to delete task');
    }
  };

  const toggleTaskComplete = async (taskId, timeSpent = null) => {
    try {
      const task = tasks.find(t => t.id === taskId);
      const response = await ApiService.updateTask(taskId, {
        completed: !task.completed,
        timeSpent: !task.completed ? timeSpent : null,
      });
      setTasks(tasks.map(t => 
        t.id === taskId ? response.task : t
      ));
    } catch (error) {
      console.error('Error toggling task:', error);
      Alert.alert('Error', 'Failed to update task');
    }
  };

  const startEditingTask = (task) => {
    setEditingTask(task);
  };

  const cancelEditing = () => {
    setEditingTask(null);
  };

  if (loading) {
    return (
      <View style={[styles.container, styles.centerContent]}>
        <ActivityIndicator size="large" color="#ffffff" />
      </View>
    );
  }

  if (!isAuthenticated) {
    return <AuthScreen onLogin={handleLogin} />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#5a67d8" />
      <View style={styles.content}>
        <Header 
          taskCount={tasks.length} 
          completedCount={tasks.filter(t => t.completed).length}
          user={user}
          onLogout={handleLogout}
        />
        <TaskForm 
          onAddTask={addTask}
          onUpdateTask={updateTask}
          editingTask={editingTask}
          onCancelEdit={cancelEditing}
        />
        <TaskList 
          tasks={tasks}
          onToggleComplete={toggleTaskComplete}
          onDeleteTask={deleteTask}
          onEditTask={startEditingTask}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#667eea',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  centerContent: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});
