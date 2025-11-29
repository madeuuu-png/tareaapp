import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTasks } from '../../context/TaskContext';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { colors } from '../../utils/colors';
import { validateTitle, validateDescription } from '../../utils/validation';

export default function CreateTaskScreen() {
  const router = useRouter();
  const { createTask } = useTasks();

  const [titulo, setTitulo] = useState('');
  const [descripcion, setDescripcion] = useState('');

  const [tituloError, setTituloError] = useState('');
  const [descripcionError, setDescripcionError] = useState('');

  const [tituloTouched, setTituloTouched] = useState(false);
  const [descripcionTouched, setDescripcionTouched] = useState(false);

  const [loading, setLoading] = useState(false);

  const handleTituloChange = (text: string) => {
    setTitulo(text);
    if (tituloTouched) {
      const error = validateTitle(text);
      setTituloError(error || '');
    }
  };

  const handleDescripcionChange = (text: string) => {
    setDescripcion(text);
    if (descripcionTouched) {
      const error = validateDescription(text);
      setDescripcionError(error || '');
    }
  };

  const handleCreate = async () => {
    setTituloTouched(true);
    setDescripcionTouched(true);

    const tituloValidation = validateTitle(titulo);
    const descripcionValidation = validateDescription(descripcion);

    setTituloError(tituloValidation || '');
    setDescripcionError(descripcionValidation || '');

    if (tituloValidation || descripcionValidation) {
      return;
    }

    setLoading(true);

    const { error } = await createTask({
      titulo: titulo.trim(),
      descripcion: descripcion.trim(),
      completada: false,
    });

    setLoading(false);

    if (error) {
      Alert.alert('Error', error);
    } else {
      Alert.alert('Éxito', 'Tarea creada correctamente', [
        {
          text: 'OK',
          onPress: () => router.back(),
        },
      ]);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.header}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>NUEVA TAREA</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.iconContainer}>
          <Text style={styles.icon}>✏️</Text>
        </View>

        <View style={styles.form}>
          <Input
            label="Título de la tarea"
            placeholder="Ej: Comprar leche"
            value={titulo}
            onChangeText={handleTituloChange}
            onBlur={() => setTituloTouched(true)}
            error={tituloError}
            touched={tituloTouched}
            maxLength={100}
            required
          />

          <View style={styles.textAreaContainer}>
            <Text style={styles.textAreaLabel}>
              Descripción <Text style={styles.required}>*</Text>
            </Text>
            <View
              style={[
                styles.textAreaWrapper,
                descripcionTouched && descripcionError && styles.textAreaError,
              ]}
            >
              <Input
                placeholder="Describe tu tarea..."
                value={descripcion}
                onChangeText={handleDescripcionChange}
                onBlur={() => setDescripcionTouched(true)}
                error={descripcionError}
                touched={descripcionTouched}
                multiline
                numberOfLines={6}
                maxLength={500}
                style={styles.textArea}
                required
              />
            </View>
            <Text style={styles.charCount}>
              {descripcion.length} / 500 caracteres
            </Text>
          </View>

          <View style={styles.buttonContainer}>
            <Button
              title="Cancelar"
              onPress={() => router.back()}
              variant="danger"
              style={styles.cancelButton}
            />
            <Button
              title="Crear"
              onPress={handleCreate}
              variant="success"
              loading={loading}
              disabled={loading}
              style={styles.createButton}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    backgroundColor: colors.secondary,
    paddingTop: 60,
    paddingBottom: 20,
    paddingHorizontal: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: colors.text,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '900',
    color: colors.white,
    letterSpacing: 1,
  },
  placeholder: {
    width: 40,
  },
  scrollContent: {
    padding: 24,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  icon: {
    fontSize: 80,
  },
  form: {
    width: '100%',
  },
  textAreaContainer: {
    marginBottom: 20,
  },
  textAreaLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  required: {
    color: colors.danger,
  },
  textAreaWrapper: {
    borderRadius: 20,
    borderWidth: 3,
    borderColor: colors.border,
    backgroundColor: colors.white,
    minHeight: 150,
    shadowColor: colors.black,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 3.84,
    elevation: 5,
  },
  textAreaError: {
    borderColor: colors.danger,
    backgroundColor: '#FFF5F5',
  },
  textArea: {
    minHeight: 140,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
  charCount: {
    fontSize: 12,
    color: colors.gray,
    textAlign: 'right',
    marginTop: 6,
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 8,
  },
  cancelButton: {
    flex: 1,
  },
  createButton: {
    flex: 1,
  },
});