import { createI18n } from "vue-i18n"

const messages = {
  es: {
    title: "Formulario de Registro",
    name: "Nombre",
    email: "Correo electrónico",
    age: "Edad",
    clear: "Limpiar",
    validate: "Validar datos",
    summary: { title: "Resumen de Registro" },
    errors: {
      name: "Ingresa al menos 2 caracteres.",
      email: "Correo no válido.",
      age: "Edad debe ser entre 18 y 120."
    }
  },
  en: {
    title: "Registration Form",
    name: "Name",
    email: "Email",
    age: "Age",
    clear: "Clear",
    validate: "Validate data",
    summary: { title: "Registration Summary" },
    errors: {
      name: "Enter at least 2 characters.",
      email: "Invalid email.",
      age: "Age must be between 18 and 120."
    }
  }
}

export default createI18n({
  locale: "es",
  fallbackLocale: "en",
  messages
})