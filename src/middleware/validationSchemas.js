export const validateSchema = (schema) => {
  return async (req, res, next) => {
    try {
      //**Validar req.body */
      const resultValidation = await schema.validate(req.body, {
        abortEarly: false, //mostrar todos los errores
        stripUnKnown: false, //eliminar los campos desconocidos
      });
      req.body = resultValidation;
      next(); //Si la validacion es ok, continua con la ejecucion del controlador
    } catch (error) {
      console.log(error.inner);
      return res.status(400).send({
        ok: false,
        message: "error de validacion",
        errors: error.inner.map((err)=> ({
            field: err.path,
            message: err.message
        }))
      })
    }
  };
};
