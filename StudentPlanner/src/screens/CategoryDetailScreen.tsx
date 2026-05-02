import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { initialTasks, Task, studyTips } from '../data/mockData';
import TaskCard from '../components/TaskCard';

export default function CategoryDetailScreen({ route, navigation }: any) {
  const { categoryName, categoryColor, categoryIcon } = route.params;
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Filter tasks by category
  const categoryTasks = tasks.filter(task => 
    categoryName === 'All' ? true : task.category === categoryName
  );

  const pendingTasks = categoryTasks.filter(task => !task.completed).length;
  const completedTasks = categoryTasks.filter(task => task.completed).length;

  // Fixed: Added fadeAnim to dependency array
  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const toggleComplete = (id: string) => {
    const task = tasks.find(t => t.id === id);
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
    
    if (task && !task.completed) {
      Alert.alert('🎉 Great Job!', `You completed "${task.title}"! Keep going!`);
    }
  };

  const deleteTask = (id: string) => {
    Alert.alert('Delete Task', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Delete', 
        style: 'destructive',
        onPress: () => {
          setTasks(tasks.filter(task => task.id !== id));
          Alert.alert('Deleted', 'Task has been deleted');
        }
      },
    ]);
  };

  const getRandomTip = () => {
    return studyTips[Math.floor(Math.random() * studyTips.length)];
  };

  return (
    <ScrollView style={styles.container}>
      {/* Category Header */}
      <Animated.View style={[styles.header, { backgroundColor: categoryColor, opacity: fadeAnim }]}>
        <Text style={styles.categoryIcon}>{categoryIcon}</Text>
        <Text style={styles.categoryName}>{categoryName}</Text>
        <Text style={styles.categoryStats}>
          {pendingTasks} pending • {completedTasks} completed
        </Text>
      </Animated.View>

      {/* Study Tip */}
      <View style={styles.tipCard}>
        <Text style={styles.tipText}>💡 Study Tip: {getRandomTip()}</Text>
      </View>

      {/* Stats Cards */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{categoryTasks.length}</Text>
          <Text style={styles.statLabel}>Total Tasks</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#10b981' }]}>
          <Text style={[styles.statNumber, { color: '#fff' }]}>{completedTasks}</Text>
          <Text style={[styles.statLabel, { color: '#fff' }]}>Completed</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: '#f59e0b' }]}>
          <Text style={[styles.statNumber, { color: '#fff' }]}>{pendingTasks}</Text>
          <Text style={[styles.statLabel, { color: '#fff' }]}>Pending</Text>
        </View>
      </View>

      {/* Tasks List */}
      <Text style={styles.sectionTitle}>
        {categoryName === 'All' ? '📋 All Tasks' : `📋 ${categoryName} Tasks`}
      </Text>
      
      {categoryTasks.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>📭</Text>
          <Text style={styles.emptyText}>No tasks in {categoryName}</Text>
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => navigation.navigate('MainTabs', { screen: 'Home' })}>
            <Text style={styles.addButtonText}>+ Add Task</Text>
          </TouchableOpacity>
        </View>
      ) : (
        categoryTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onPress={() => navigation.navigate('Detail', { task })}
            onComplete={() => toggleComplete(task.id)}
            onDelete={() => deleteTask(task.id)}
          />
        ))
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { 
    padding: 40, 
    alignItems: 'center',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  categoryIcon: { fontSize: 60, marginBottom: 10 },
  categoryName: { color: '#fff', fontSize: 32, fontWeight: 'bold', marginBottom: 10 },
  categoryStats: { color: '#fff', fontSize: 14, opacity: 0.9 },
  tipCard: { backgroundColor: '#fef3c7', margin: 15, padding: 12, borderRadius: 10, borderLeftWidth: 4, borderLeftColor: '#f59e0b' },
  tipText: { color: '#92400e', fontSize: 14 },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-around', padding: 10, marginTop: -20 },
  statCard: { backgroundColor: '#fff', padding: 15, borderRadius: 15, alignItems: 'center', minWidth: 100, elevation: 3 },
  statNumber: { fontSize: 24, fontWeight: 'bold', color: '#6366f1' },
  statLabel: { fontSize: 12, color: '#666', marginTop: 5 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', marginLeft: 15, marginTop: 20, marginBottom: 10 },
  emptyState: { alignItems: 'center', padding: 60 },
  emptyEmoji: { fontSize: 60, marginBottom: 15 },
  emptyText: { fontSize: 16, color: '#999', marginBottom: 20, textAlign: 'center' },
  addButton: { backgroundColor: '#6366f1', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 10 },
  addButtonText: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
});