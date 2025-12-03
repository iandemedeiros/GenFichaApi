import { celebrate, Joi, Segments } from "celebrate";

export { Joi, Segments };

export function validate(schemas) {
  return celebrate(schemas, {
    abortEarly: false,
    stripUnknown: true,
  });
}
