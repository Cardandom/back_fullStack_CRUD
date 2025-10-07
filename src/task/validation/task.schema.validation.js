import * as Yup from "yup";

export const createTaskSchema = Yup.object().shape({
  title: Yup.string()
    .required("El titulo es requerido")
    .min(3, "El titulo debe tener al menos 3 caracteres")
    .max(100, "El titulo no debe tener mas de 100 caracteres"),

  description: Yup.string()
    .min(10, "La descripcion debe tener al menos 10 caracteres")
    .max(100, "La descripcion no debe tener mas de 100 caracteres"),

  status: Yup.string()
  .transform((value) => value.toLowerCase())
  .oneOf(["pendiente", "completada"]),
});

export const updateTaskSchema = Yup.object().shape({
  title: Yup.string()
    .min(3, "El titulo debe tener al menos 3 caracteres")
    .max(100, "El titulo no debe tener mas de 100 caracteres"),

  description: Yup.string()
    .min(10, "La descripcion debe tener al menos 10 caracteres")
    .max(100, "La descripcion no debe tener mas de 100 caracteres"),

  status: Yup.string().oneOf(["pendiente", "completada"]),
});
