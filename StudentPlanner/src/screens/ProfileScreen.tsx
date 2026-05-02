import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, ScrollView, TouchableOpacity, Alert } from 'react-native';

export default function ProfileScreen() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [emailNotifications, setEmailNotifications] = useState(false);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>👨‍🎓</Text>
        </View>
        <Text style={styles.name}>Sonam</Text>
        <Text style={styles.email}>02240355.cst@rub.edu.bt</Text>
        <TouchableOpacity style={styles.editButton}>
          <Text style={styles.editButtonText}>Edit Profile</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        
        <View style={styles.setting}>
          <View>
            <Text style={styles.settingText}>Push Notifications</Text>
            <Text style={styles.settingDesc}>Get reminders for upcoming tasks</Text>
          </View>
          <Switch value={notifications} onValueChange={setNotifications} trackColor={{ false: '#ddd', true: '#6366f1' }} />
        </View>

        <View style={styles.setting}>
          <View>
            <Text style={styles.settingText}>Email Notifications</Text>
            <Text style={styles.settingDesc}>Receive daily task summaries</Text>
          </View>
          <Switch value={emailNotifications} onValueChange={setEmailNotifications} trackColor={{ false: '#ddd', true: '#6366f1' }} />
        </View>

        <View style={styles.setting}>
          <View>
            <Text style={styles.settingText}>Dark Mode</Text>
          </View>
          <Switch value={darkMode} onValueChange={setDarkMode} disabled trackColor={{ false: '#ddd', true: '#020210' }} />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Study Statistics</Text>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Tasks Completed This Week</Text>
          <Text style={styles.statValue}>9</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Study Hours This Month</Text>
          <Text style={styles.statValue}>30 hrs</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Current Streak</Text>
          <Text style={styles.statValue}>7 days</Text>
        </View>
      </View>

    
      <TouchableOpacity style={styles.logoutButton} onPress={() => Alert.alert('Logout', 'Are you sure?', [{ text: 'Cancel' }, { text: 'Logout' }])}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  header: { backgroundColor: '#6366f1', padding: 30, alignItems: 'center', borderBottomLeftRadius: 30, borderBottomRightRadius: 30 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#fff', alignItems: 'center', justifyContent: 'center', marginBottom: 15 },
  avatarText: { fontSize: 40 },
  name: { color: '#fff', fontSize: 24, fontWeight: 'bold' },
  email: { color: '#fff', fontSize: 14, marginTop: 5, opacity: 0.9 },
  editButton: { marginTop: 15, paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)' },
  editButtonText: { color: '#fff', fontSize: 14 },
  section: { backgroundColor: '#fff', margin: 15, padding: 20, borderRadius: 15, elevation: 2 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, color: '#333' },
  setting: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  settingText: { fontSize: 16, fontWeight: '500', color: '#333' },
  settingDesc: { fontSize: 12, color: '#999', marginTop: 2 },
  stat: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: '#f0f0f0' },
  statLabel: { fontSize: 14, color: '#666' },
  statValue: { fontSize: 16, fontWeight: 'bold', color: '#6366f1' },
  aboutText: { fontSize: 14, color: '#666', marginTop: 5, lineHeight: 20 },
  logoutButton: { backgroundColor: '#ef4444', margin: 15, padding: 15, borderRadius: 12, alignItems: 'center' },
  logoutText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});