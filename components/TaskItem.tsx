import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Task } from '../types/database.types';
import { colors } from '../utils/colors';
import { useTasks } from '../context/TaskContext';

interface TaskItemProps {
  task: Task;
  onPress: () => void;
}

export default function TaskItem({ task, onPress }: TaskItemProps) {
  const { toggleTask, deleteTask } = useTasks();

  const handleToggle = async () => {
    await toggleTask(task.id, !task.completada);
  };

  const handleDelete = () => {
    Alert.alert(
      'Eliminar tarea',
      '¿Estás seguro de que quieres eliminar esta tarea?',
      [
        {
          text: 'Cancelar',
          style: 'cancel',
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            await deleteTask(task.id);
          },
        },
      ]
    );
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-ES', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <TouchableOpacity
      style={[
        styles.container,
        task.completada && styles.containerCompleted,
      ]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={styles.content}>
        <TouchableOpacity
          onPress={handleToggle}
          style={styles.checkboxContainer}
        >
          <View
            style={[
              styles.checkbox,
              task.completada && styles.checkboxChecked,
            ]}
          >
            {task.completada && (
              <Text style={styles.checkmark}>✓</Text>
            )}
          </View>
        </TouchableOpacity>

        <View style={styles.textContainer}>
          <Text
            style={[
              styles.title,
              task.completada && styles.titleCompleted,
            ]}
            numberOfLines={1}
          >
            {task.titulo}
          </Text>
          
          {task.descripcion && (
            <Text
              style={[
                styles.description,
                task.completada && styles.descriptionCompleted,
              ]}
              numberOfLines={2}
            >
              {task.descripcion}
            </Text>
          )}
          
          <Text style={styles.date}>
            {formatDate(task.created_at)}
          </Text>
        </View>

        <TouchableOpacity
          onPress={handleDelete}
          style={styles.deleteButton}
        >
          <Text style={styles.deleteIcon}>🗑️</Text>
        </TouchableOpacity>
      </View>

      {task.completada && (
        <View style={styles.completedBadge}>
          <Text style={styles.completedText}>COMPLETADA</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    borderRadius: 20,
    marginBottom: 16,
    borderWidth: 3,
    borderColor: colors.primary,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
    overflow: 'hidden',
  },
  containerCompleted: {
    borderColor: colors.success,
    backgroundColor: colors.cloud,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  checkboxContainer: {
    marginRight: 12,
  },
  checkbox: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 3,
    borderColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
  },
  checkboxChecked: {
    backgroundColor: colors.success,
    borderColor: colors.success,
  },
  checkmark: {
    color: colors.white,
    fontSize: 20,
    fontWeight: '900',
  },
  textContainer: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 4,
  },
  titleCompleted: {
    textDecorationLine: 'line-through',
    color: colors.gray,
  },
  description: {
    fontSize: 14,
    color: colors.textLight,
    marginBottom: 6,
    lineHeight: 20,
  },
  descriptionCompleted: {
    color: colors.gray,
  },
  date: {
    fontSize: 12,
    color: colors.gray,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  deleteButton: {
    padding: 8,
  },
  deleteIcon: {
    fontSize: 24,
  },
  completedBadge: {
    backgroundColor: colors.success,
    paddingVertical: 6,
    alignItems: 'center',
  },
  completedText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1,
  },
});