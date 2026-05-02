import React, {  useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  ScrollView,  // ✅ Fixed: Changed 'Scrollview' to 'ScrollView'
} from 'react-native';  // ✅ Fixed: Added closing bracket

export default function AnimationDemoScreen({ route }: any) {
  const { tasks } = route.params || { tasks: [] };
 
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(100)).current;
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Welcome animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();

    // Progress animation based on task completion
    const completedCount = tasks.filter((t: any) => t.completed).length;
    const progress = tasks.length > 0 ? completedCount / tasks.length : 0;
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, [fadeAnim, slideAnim, progressAnim, tasks]);

  const celebrateTask = () => {
    // Celebration animation sequence
    Animated.sequence([
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(rotateAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const rotateInterpolate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  const completedCount = tasks.filter((t: any) => t.completed).length;
  const progressPercent = tasks.length > 0 ? (completedCount / tasks.length * 100).toFixed(0) : 0;

  return (
    <ScrollView style={styles.container}>
      <Animated.View style={[styles.header, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        <Text style={styles.headerTitle}>🎯 Your Progress</Text>
        <Text style={styles.headerSubtitle}>Watch your productivity come alive!</Text>
      </Animated.View>

      {/* Progress Animation */}
      <Animated.View style={styles.progressCard}>
        <Text style={styles.cardTitle}>📊 Task Completion Progress</Text>
        <View style={styles.progressBarContainer}>
          <Animated.View
            style={[
              styles.progressBar,
              {
                width: progressAnim.interpolate({
                  inputRange: [0, 1],
                  outputRange: ['0%', '100%'],
                }),
              },
            ]}
          />
        </View>
        <Text style={styles.progressText}>
          {completedCount} / {tasks.length} Tasks Completed ({progressPercent}%)
        </Text>
      </Animated.View>

      {/* Celebration Animation */}
      <TouchableOpacity onPress={celebrateTask}>
        <Animated.View
          style={[
            styles.celebrationCard,
            { transform: [{ rotate: rotateInterpolate }] },
          ]}>
          <Text style={styles.cardTitle}>🎉 Celebrate Milestones!</Text>
          <Text style={styles.cardText}>Tap to celebrate a completed task</Text>
        </Animated.View>
      </TouchableOpacity>

      {/* Priority Animation Example */}
      <Animated.View style={[styles.priorityCard, { opacity: fadeAnim }]}>
        <Text style={styles.cardTitle}>⚡ Priority Tasks Animation</Text>
        <View style={styles.priorityList}>
          {tasks
            .filter((t: any) => t.priority === 'high' && !t.completed)
            .slice(0, 3)
            .map((task: any, index: number) => (
              <Animated.View
                key={task.id}
                style={[
                  styles.priorityTask,
                  {
                    transform: [
                      {
                        scale: fadeAnim.interpolate({
                          inputRange: [0, 1],
                          outputRange: [0.8, 1],
                        }),
                      },
                    ],
                  },
                ]}>
                <Text style={styles.priorityTaskText}>🔴 {task.title}</Text>
              </Animated.View>
            ))}
        </View>
        {tasks.filter((t: any) => t.priority === 'high' && !t.completed).length === 0 && (
          <Text style={styles.noTasks}>No high priority tasks! Great job! 🎯</Text>
        )}
      </Animated.View>

      {/* Task Animation Demo */}
      <Animated.View style={[styles.demoCard, { opacity: fadeAnim }]}>
        <Text style={styles.cardTitle}>✨ Animation Effects</Text>
        <Text style={styles.demoText}>
          • Fade: Tasks appear smoothly
        </Text>
        <Text style={styles.demoText}>
          • Slide: Progress bar fills up
        </Text>
        <Text style={styles.demoText}>
          • Scale: Checkboxes bounce on complete
        </Text>
        <Text style={styles.demoText}>
          • Rotate: Celebration effect
        </Text>
        <Text style={styles.demoText}>
          • Progress: Visual task tracking
        </Text>
      </Animated.View>

      {/* Quote Animation */}
      <Animated.View style={[styles.quoteCard, { opacity: fadeAnim }]}>
        <Text style={styles.quoteText}>
    <>Hello, World!</> 
        </Text>
        <Text style={styles.quoteAuthor}>- Mark Twain</Text>
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#6366f1', padding: 30, paddingTop: 50, alignItems: 'center' },
  headerTitle: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  headerSubtitle: { color: '#fff', fontSize: 14, marginTop: 5, opacity: 0.9 },
  progressCard: { backgroundColor: '#fff', margin: 15, padding: 20, borderRadius: 15, elevation: 3 },
  cardTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#333' },
  progressBarContainer: { height: 30, backgroundColor: '#e5e7eb', borderRadius: 15, overflow: 'hidden', marginVertical: 10 },
  progressBar: { height: '100%', backgroundColor: '#10b981', borderRadius: 15 },
  progressText: { textAlign: 'center', marginTop: 10, fontSize: 14, color: '#666' },
  celebrationCard: { backgroundColor: '#f59e0b', margin: 15, padding: 20, borderRadius: 15, alignItems: 'center', elevation: 3 },
  cardText: { color: '#fff', marginTop: 5, fontSize: 14 },
  priorityCard: { backgroundColor: '#fff', margin: 15, padding: 20, borderRadius: 15, elevation: 3 },
  priorityList: { marginTop: 10 },
  priorityTask: { padding: 10, backgroundColor: '#fee2e2', borderRadius: 8, marginBottom: 8 },
  priorityTaskText: { fontSize: 14, fontWeight: '500' },
  noTasks: { textAlign: 'center', color: '#10b981', padding: 20, fontSize: 14 },
  demoCard: { backgroundColor: '#6366f1', margin: 15, padding: 20, borderRadius: 15, elevation: 3 },
  demoText: { color: '#fff', fontSize: 14, marginBottom: 8 },
  quoteCard: { backgroundColor: '#8b5cf6', margin: 15, padding: 20, borderRadius: 15, alignItems: 'center', elevation: 3 },
  quoteText: { color: '#fff', fontSize: 16, fontStyle: 'italic', textAlign: 'center' },
  quoteAuthor: { color: '#fff', fontSize: 12, marginTop: 10, opacity: 0.8 },
});