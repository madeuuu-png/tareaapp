import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Task, InsertTask, UpdateTask } from '../types/database.types';
import { useAuth } from './AuthContext';

interface TaskContextType {
  tasks: Task[];
  loading: boolean;
  error: string | null;
  getTasks: () => Promise<void>;
  createTask: (task: Omit<InsertTask, 'user_id'>) => Promise<{ error: string | null }>;
  updateTask: (id: string, updates: UpdateTask) => Promise<{ error: string | null }>;
  deleteTask: (id: string) => Promise<{ error: string | null }>;
  toggleTask: (id: string, completada: boolean) => Promise<{ error: string | null }>;
  getTaskById: (id: string) => Task | undefined;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

export function TaskProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Obtener todas las tareas del usuario
  const getTasks = async () => {
    if (!user) {
      setTasks([]);
      return;
    }

    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('tasks')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false });

      if (fetchError) throw fetchError;

      setTasks(data || []);
    } catch (err: any) {
      setError(err.message || 'Error al cargar tareas');
      console.error('Error al obtener tareas:', err);
    } finally {
      setLoading(false);
    }
  };

  // Crear una nueva tarea
  const createTask = async (task: Omit<InsertTask, 'user_id'>) => {
    if (!user) {
      return { error: 'Usuario no autenticado' };
    }

    try {
      const { data, error: insertError } = await supabase
        .from('tasks')
        .insert([
          {
            ...task,
            user_id: user.id,
          },
        ])
        .select()
        .single();

      if (insertError) throw insertError;

      if (data) {
        setTasks((prev) => [data, ...prev]);
      }

      return { error: null };
    } catch (err: any) {
      const errorMessage = err.message || 'Error al crear tarea';
      setError(errorMessage);
      return { error: errorMessage };
    }
  };

  // Actualizar una tarea
  const updateTask = async (id: string, updates: UpdateTask) => {
    try {
      const { data, error: updateError } = await supabase
        .from('tasks')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (updateError) throw updateError;

      if (data) {
        setTasks((prev) =>
          prev.map((task) => (task.id === id ? data : task))
        );
      }

      return { error: null };
    } catch (err: any) {
      const errorMessage = err.message || 'Error al actualizar tarea';
      setError(errorMessage);
      return { error: errorMessage };
    }
  };

  // Eliminar una tarea
  const deleteTask = async (id: string) => {
    try {
      const { error: deleteError } = await supabase
        .from('tasks')
        .delete()
        .eq('id', id);

      if (deleteError) throw deleteError;

      setTasks((prev) => prev.filter((task) => task.id !== id));

      return { error: null };
    } catch (err: any) {
      const errorMessage = err.message || 'Error al eliminar tarea';
      setError(errorMessage);
      return { error: errorMessage };
    }
  };

  // Cambiar estado de completada
  const toggleTask = async (id: string, completada: boolean) => {
    return updateTask(id, { completada });
  };

  // Obtener tarea por ID
  const getTaskById = (id: string) => {
    return tasks.find((task) => task.id === id);
  };

  // Cargar tareas cuando el usuario cambia
  useEffect(() => {
    if (user) {
      getTasks();
    } else {
      setTasks([]);
    }
  }, [user]);

  const value = {
    tasks,
    loading,
    error,
    getTasks,
    createTask,
    updateTask,
    deleteTask,
    toggleTask,
    getTaskById,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export function useTasks() {
  const context = useContext(TaskContext);
  if (context === undefined) {
    throw new Error('useTasks debe ser usado dentro de un TaskProvider');
  }
  return context;
}