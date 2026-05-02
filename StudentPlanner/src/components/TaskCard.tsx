import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  dueTime: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  category: string;
  createdAt: string;
}

interface TaskCardProps {
  task: Task;
  onPress: () => void;
  onComplete: () => void;
  onDelete: () => void;
}

export default function TaskCard({ task, onPress, onComplete, onDelete }: TaskCardProps) {
  const getPriorityColor = () => {
    switch(task.priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      default: return '#10b981';
    }
  };

  return (
    <View style={styles.card}>
      <TouchableOpacity style={styles.checkbox} onPress={onComplete}>
        <View style={[styles.checkboxInner, task.completed && styles.checkboxChecked]}>
          {task.completed && <Text style={styles.checkmark}>✓</Text>}
        </View>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.content} onPress={onPress}>
        <Text style={[styles.title, task.completed && styles.completedText]}>{task.title}</Text>
        <Text style={styles.category}>{task.category}</Text>
        <View style={styles.footer}>
          <Text style={[styles.priority, { color: getPriorityColor() }]}>
            {task.priority === 'high' ? '🔴 High' : task.priority === 'medium' ? '🟠 Medium' : '🟢 Low'}
          </Text>
          <Text style={styles.date}>📅 {task.dueDate}</Text>
        </View>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.deleteBtn} onPress={onDelete}>
        <Text style={styles.deleteText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { 
    flexDirection: 'row', 
    backgroundColor: '#fff', 
    marginHorizontal: 15, 
    marginBottom: 10, 
    padding: 15, 
    borderRadius: 12, 
    elevation: 2, 
    alignItems: 'center' 
  },
  checkbox: { marginRight: 12 },
  checkboxInner: { 
    width: 24, 
    height: 24, 
    borderRadius: 12, 
    borderWidth: 2, 
    borderColor: '#6366f1', 
    alignItems: 'center', 
    justifyContent: 'center' 
  },
  checkboxChecked: { backgroundColor: '#6366f1' },
  checkmark: { color: '#fff', fontSize: 14, fontWeight: 'bold' },
  content: { flex: 1 },
  title: { fontSize: 16, fontWeight: 'bold', color: '#333' },
  completedText: { textDecorationLine: 'line-through', color: '#999' },
  category: { fontSize: 12, color: '#4c4eb1', marginTop: 4 },
  footer: { flexDirection: 'row', marginTop: 8, gap: 10 },
  priority: { fontSize: 12 },
  date: { fontSize: 11, color: '#999' },
  deleteBtn: { padding: 5 },
  deleteText: { fontSize: 20 },
});