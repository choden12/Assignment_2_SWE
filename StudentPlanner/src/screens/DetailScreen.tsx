import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView } from 'react-native';

export default function DetailScreen({ route, navigation }: any) {
  const { task } = route.params;
  const [completed, setCompleted] = useState(task.completed);

  const handleComplete = () => {
    setCompleted(true);
    Alert.alert(
      '🎉 Congratulations!',
      `You completed "${task.title}"!\n\nKeep up the great work!`,
      [{ text: 'OK', onPress: () => navigation.goBack() }]
    );
  };

  const getPriorityColor = () => {
    switch(task.priority) {
      case 'high': return '#ef4444';
      case 'medium': return '#f59e0b';
      default: return '#10b981';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={[styles.priorityBar, { backgroundColor: getPriorityColor() }]} />
      
      <View style={styles.content}>
        <Text style={styles.title}>{task.title}</Text>
        
        <View style={styles.badgeContainer}>
          <View style={[styles.badge, { backgroundColor: getPriorityColor() }]}>
            <Text style={styles.badgeText}>
              {task.priority === 'high' ? '🔴 High Priority' : task.priority === 'medium' ? '🟠 Medium Priority' : '🟢 Low Priority'}
            </Text>
          </View>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>📁 {task.category}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📝 Description</Text>
          <Text style={styles.description}>{task.description}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⏰ Due Date & Time</Text>
          <Text style={styles.info}>📅 Date: {task.dueDate}</Text>
          <Text style={styles.info}>⏰ Time: {task.dueTime}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📊 Status</Text>
          <Text style={[styles.info, completed && styles.completedText]}>
            {completed ? '✅ Completed' : '⏳ Pending'}
          </Text>
        </View>

        {!completed && (
          <TouchableOpacity style={styles.completeButton} onPress={handleComplete}>
            <Text style={styles.completeButtonText}>✓ Mark as Complete</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Text style={styles.backButtonText}>← Go Back</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  priorityBar: { height: 5 },
  content: { padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#333', marginBottom: 15 },
  badgeContainer: { flexDirection: 'row', gap: 10, marginBottom: 20, flexWrap: 'wrap' },
  badge: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, backgroundColor: '#f0f0f0' },
  badgeText: { fontSize: 12, fontWeight: '500' },
  section: { marginBottom: 25 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', color: '#333', marginBottom: 10 },
  description: { fontSize: 16, color: '#666', lineHeight: 24 },
  info: { fontSize: 16, color: '#666', marginBottom: 8 },
  completedText: { color: '#10b981', fontWeight: 'bold' },
  completeButton: { backgroundColor: '#10b981', padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 20 },
  completeButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  backButton: { padding: 15, alignItems: 'center', marginTop: 10 },
  backButtonText: { color: '#6366f1', fontSize: 16 },
});