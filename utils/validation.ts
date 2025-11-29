// Validar email
export const validateEmail = (email: string): string | null => {
    if (!email) {
      return 'El correo es obligatorio';
    }
  
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return 'El correo no es válido';
    }
  
    return null;
  };
  
  // Validar contraseña
  export const validatePassword = (password: string): string | null => {
    if (!password) {
      return 'La contraseña es obligatoria';
    }
  
    if (password.length < 6) {
      return 'La contraseña debe tener al menos 6 caracteres';
    }
  
    return null;
  };
  
  // Validar nombre (sin caracteres especiales)
  export const validateName = (name: string): string | null => {
    if (!name) {
      return 'El nombre es obligatorio';
    }
  
    if (name.trim().length < 2) {
      return 'El nombre debe tener al menos 2 caracteres';
    }
  
    // Solo letras, espacios y tildes
    const nameRegex = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    if (!nameRegex.test(name)) {
      return 'El nombre solo puede contener letras';
    }
  
    return null;
  };
  
  // Validar título de tarea
  export const validateTitle = (title: string): string | null => {
    if (!title) {
      return 'El título es obligatorio';
    }
  
    if (title.trim().length < 3) {
      return 'El título debe tener al menos 3 caracteres';
    }
  
    if (title.length > 100) {
      return 'El título no puede exceder 100 caracteres';
    }
  
    // No permitir solo caracteres especiales
    const specialCharsOnly = /^[^a-zA-Z0-9]+$/;
    if (specialCharsOnly.test(title)) {
      return 'El título debe contener letras o números';
    }
  
    return null;
  };
  
  // Validar descripción de tarea
  export const validateDescription = (description: string): string | null => {
    if (!description) {
      return 'La descripción es obligatoria';
    }
  
    if (description.trim().length < 5) {
      return 'La descripción debe tener al menos 5 caracteres';
    }
  
    if (description.length > 500) {
      return 'La descripción no puede exceder 500 caracteres';
    }
  
    return null;
  };
  
  // Validar que las contraseñas coincidan
  export const validatePasswordMatch = (
    password: string,
    confirmPassword: string
  ): string | null => {
    if (password !== confirmPassword) {
      return 'Las contraseñas no coinciden';
    }
  
    return null;
  };