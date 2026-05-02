import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function CategoryScreen() {
  const navigation = useNavigation();

  const categories = [
    { 
      id: '1', 
      name: 'All', 
      icon: '📋', 
      color: '#6366f1',
      description: 'View all your tasks'
    },
    { 
      id: '2', 
      name: 'Assignment', 
      icon: '📝', 
      color: '#ef4444',
      description: 'Homework & projects'
    },
    { 
      id: '3', 
      name: 'Exam', 
      icon: '📚', 
      color: '#f59e0b',
      description: 'Tests & quizzes'
    },
    { 
      id: '4', 
      name: 'Meeting', 
      icon: '👥', 
      color: '#10b981',
      description: 'Group discussions'
    },
    { 
      id: '5', 
      name: 'Personal', 
      icon: '🎯', 
      color: '#8b5cf6',
      description: 'Self-care tasks'
    },
  ];

  const handleCategoryPress = (category: any) => {
    // @ts-ignore - Ignore TypeScript error for navigation
    navigation.navigate('CategoryDetail', {
      categoryName: category.name,
      categoryColor: category.color,
      categoryIcon: category.icon,
    });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={[styles.card, { backgroundColor: item.color }]}
            onPress={() => handleCategoryPress(item)}>
            <Text style={styles.categoryIcon}>{item.icon}</Text>
            <Text style={styles.categoryName}>{item.name}</Text>
            <Text style={styles.categoryDesc}>{item.description}</Text>
            <View style={styles.arrowContainer}>
              <Text style={styles.arrow}>→</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#f5f5f5' 
  },
  listContainer: { 
    padding: 10 
  },
  card: { 
    flex: 1, 
    margin: 10, 
    padding: 20, 
    borderRadius: 15, 
    alignItems: 'center', 
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    minHeight: 180,
    justifyContent: 'center',
    position: 'relative',
  },
  categoryIcon: { 
    fontSize: 48, 
    marginBottom: 12 
  },
  categoryName: { 
    color: '#fff', 
    fontSize: 22, 
    fontWeight: 'bold',
    marginBottom: 8,
  },
  categoryDesc: { 
    color: '#fff', 
    fontSize: 12, 
    textAlign: 'center', 
    opacity: 0.9,
  },
  arrowContainer: {
    position: 'absolute',
    bottom: 15,
    right: 15,
  },
  arrow: {
    color: '#fff',
    fontSize: 20,
    opacity: 0.7,
  },
});