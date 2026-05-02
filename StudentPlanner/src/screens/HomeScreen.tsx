import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  TextInput,
  Modal,
  Alert,
} from 'react-native';
import { initialTasks, Task, studyTips, categories } from '../data/mockData';
import TaskCard from '../components/TaskCard';

export default function HomeScreen({ navigation }: any) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [modalVisible, setModalVisible] = useState(false);
  const [editTask, setEditTask] = useState<Task | null>(null);
  const [filterCategory, setFilterCategory] = useState('All');
  const [showCompleted, setShowCompleted] = useState(true);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    dueDate: '',
    dueTime: '',
    priority: 'medium' as 'high' | 'medium' | 'low',
    category: 'Assignment',
  });
  
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 800,
      useNativeDriver: true,
    }).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filteredTasks = tasks.filter(task => {
    const categoryMatch = filterCategory === 'All' || task.category === filterCategory;
    const completedMatch = showCompleted || !task.completed;
    return categoryMatch && completedMatch;
  });

  const addTask = () => {
    if (!newTask.title) {
      Alert.alert('Error', 'Please enter task title');
      return;
    }
    
    const task: Task = {
      id: Date.now().toString(),
      title: newTask.title,
      description: newTask.description || 'No description',
      dueDate: newTask.dueDate || new Date().toISOString().split('T')[0],
      dueTime: newTask.dueTime || '23:59',
      priority: newTask.priority,
      completed: false,
      category: newTask.category,
      createdAt: new Date().toISOString(),
    };
    
    setTasks([task, ...tasks]);
    setModalVisible(false);
    setNewTask({ title: '', description: '', dueDate: '', dueTime: '', priority: 'medium', category: 'Assignment' });
    Alert.alert('Success', 'Task added successfully!');
  };

  const updateTask = () => {
    if (!editTask) return;
    setTasks(tasks.map(task => task.id === editTask.id ? editTask : task));
    setEditTask(null);
    Alert.alert('Success', 'Task updated successfully!');
  };

  const toggleComplete = (id: string) => {
    const task = tasks.find(t => t.id === id);
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
    
    if (task && !task.completed) {
      Alert.alert('Great Job!', `You completed "${task.title}"! Keep going!`);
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

  const completedCount = tasks.filter(t => t.completed).length;
  const highPriorityCount = tasks.filter(t => t.priority === 'high' && !t.completed).length;
  const todayTasks = tasks.filter(t => t.dueDate === new Date().toISOString().split('T')[0] && !t.completed);
  const randomTip = studyTips[Math.floor(Math.random() * studyTips.length)];

  return (
    <ScrollView style={styles.container}>
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <Text style={styles.title}> Focus To-Do</Text>
        <Text style={styles.date}>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</Text>
      </Animated.View>

      <View style={styles.tipCard}>
        <Text style={styles.tipText}>Study Tip: {randomTip}</Text>
      </View>

      <View style={styles.statsContainer}>
        <TouchableOpacity style={styles.statCard} onPress={() => setShowCompleted(!showCompleted)}>
          <Text style={styles.statNumber}>{tasks.length}</Text>
          <Text style={styles.statLabel}>Total Tasks</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.statCard} onPress={() => navigation.navigate('AnimationDemo', { tasks })}>
          <Text style={styles.statNumber}>{completedCount}</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.statCard}>
          <Text style={styles.statNumber}>{highPriorityCount}</Text>
          <Text style={styles.statLabel}>High Priority</Text>
        </TouchableOpacity>
      </View>

      {todayTasks.length > 0 && (
        <View style={styles.todayCard}>
          <Text style={styles.todayTitle}> Today Focus</Text>
          {todayTasks.map(task => (
            <Text key={task.id} style={styles.todayTask}>• {task.title}</Text>
          ))}
        </View>
      )}

      <TouchableOpacity style={styles.addButton} onPress={() => setModalVisible(true)}>
        <Text style={styles.addButtonText}>+ Add New Task</Text>
      </TouchableOpacity>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.filterChip, filterCategory === cat.name && styles.filterChipActive]}
            onPress={() => setFilterCategory(cat.name)}>
            <Text style={[styles.filterText, filterCategory === cat.name && styles.filterTextActive]}>
              {cat.icon} {cat.name}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <Text style={styles.sectionTitle}> My Tasks ({filteredTasks.length})</Text>
      {filteredTasks.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyEmoji}>🎉</Text>
          <Text style={styles.emptyText}>No tasks found! Enjoy your free time!</Text>
        </View>
      ) : (
        filteredTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onPress={() => navigation.navigate('Detail', { task })}
            onComplete={() => toggleComplete(task.id)}
            onDelete={() => deleteTask(task.id)}
          />
        ))
      )}

      <Modal visible={modalVisible || !!editTask} animationType="slide" transparent={true}>
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{editTask ? 'Edit Task' : 'Add New Task'}</Text>
            
            <TextInput
              style={styles.input}
              placeholder="Task title *"
              value={editTask ? editTask.title : newTask.title}
              onChangeText={(text) => editTask ? setEditTask({ ...editTask, title: text }) : setNewTask({ ...newTask, title: text })}
            />
            
            <TextInput
              style={[styles.input, styles.textArea]}
              placeholder="Description"
              multiline
              value={editTask ? editTask.description : newTask.description}
              onChangeText={(text) => editTask ? setEditTask({ ...editTask, description: text }) : setNewTask({ ...newTask, description: text })}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Due Date (YYYY-MM-DD)"
              value={editTask ? editTask.dueDate : newTask.dueDate}
              onChangeText={(text) => editTask ? setEditTask({ ...editTask, dueDate: text }) : setNewTask({ ...newTask, dueDate: text })}
            />
            
            <TextInput
              style={styles.input}
              placeholder="Due Time (HH:MM)"
              value={editTask ? editTask.dueTime : newTask.dueTime}
              onChangeText={(text) => editTask ? setEditTask({ ...editTask, dueTime: text }) : setNewTask({ ...newTask, dueTime: text })}
            />
            
            <View style={styles.prioritySelector}>
              <Text style={styles.label}>Priority:</Text>
              {(['high', 'medium', 'low'] as const).map(p => (
                <TouchableOpacity 
                  key={p}
                  style={[styles.priorityOption, (editTask ? editTask.priority : newTask.priority) === p && styles[`priorityOption${p}`]]}
                  onPress={() => editTask ? setEditTask({ ...editTask, priority: p }) : setNewTask({ ...newTask, priority: p })}>
                  <Text>{p.charAt(0).toUpperCase() + p.slice(1)}</Text>
                </TouchableOpacity>
              ))}
            </View>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => { setModalVisible(false); setEditTask(null); }}>
                <Text>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.saveBtn} onPress={editTask ? updateTask : addTask}>
                <Text style={styles.saveBtnText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#6366f1', padding: 30, paddingTop: 50, borderBottomLeftRadius: 20, borderBottomRightRadius: 20 },
  title: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  date: { color: '#fff', fontSize: 14, marginTop: 5, opacity: 0.9 },
  tipCard: { backgroundColor: '#fef3c7', margin: 15, padding: 12, borderRadius: 10, borderLeftWidth: 4, borderLeftColor: '#f59e0b' },
  tipText: { color: '#92400e', fontSize: 14 },
  statsContainer: { flexDirection: 'row', justifyContent: 'space-around', padding: 10, marginTop: -10 },
  statCard: { backgroundColor: '#fff', padding: 15, borderRadius: 15, alignItems: 'center', minWidth: 100, elevation: 3 },
  statNumber: { fontSize: 24, fontWeight: 'bold', color: '#6366f1' },
  statLabel: { fontSize: 12, color: '#666', marginTop: 5 },
  todayCard: { backgroundColor: '#e0e7ff', margin: 15, padding: 15, borderRadius: 12 },
  todayTitle: { fontSize: 16, fontWeight: 'bold', color: '#4338ca', marginBottom: 8 },
  todayTask: { fontSize: 14, color: '#4338ca', marginBottom: 4 },
  addButton: { backgroundColor: '#10b981', margin: 15, padding: 15, borderRadius: 12, alignItems: 'center' },
  addButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  filterContainer: { paddingHorizontal: 15, marginBottom: 10 },
  filterChip: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, backgroundColor: '#fff', marginRight: 10, borderWidth: 1, borderColor: '#ddd' },
  filterChipActive: { backgroundColor: '#6366f1', borderColor: '#6366f1' },
  filterText: { fontSize: 14, color: '#666' },
  filterTextActive: { color: '#fff' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginLeft: 15, marginTop: 10, marginBottom: 10 },
  emptyState: { alignItems: 'center', padding: 50 },
  emptyEmoji: { fontSize: 50, marginBottom: 10 },
  emptyText: { fontSize: 16, color: '#999', textAlign: 'center' },
  modalContainer: { flex: 1, justifyContent: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { backgroundColor: '#fff', margin: 20, padding: 20, borderRadius: 15 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12, marginBottom: 10, fontSize: 16 },
  textArea: { height: 80, textAlignVertical: 'top' },
  label: { fontSize: 14, fontWeight: 'bold', marginRight: 10 },
  prioritySelector: { flexDirection: 'row', alignItems: 'center', marginBottom: 15, flexWrap: 'wrap', gap: 8 },
  priorityOption: { paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20, backgroundColor: '#f0f0f0' },
  priorityOptionhigh: { backgroundColor: '#fee2e2' },
  priorityOptionmedium: { backgroundColor: '#fed7aa' },
  priorityOptionlow: { backgroundColor: '#d1fae5' },
  modalButtons: { flexDirection: 'row', justifyContent: 'space-between', gap: 10, marginTop: 10 },
  cancelBtn: { flex: 1, padding: 12, borderRadius: 8, backgroundColor: '#f0f0f0', alignItems: 'center' },
  saveBtn: { flex: 1, padding: 12, borderRadius: 8, backgroundColor: '#6366f1', alignItems: 'center' },
  saveBtnText: { color: '#fff', fontWeight: 'bold' },
});