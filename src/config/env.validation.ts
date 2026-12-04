
import Joi from 'joi';

export type NodeEnv = 'development' | 'production' | 'test';

export interface EnvVars {
  NODE_ENV: NodeEnv;
  PORT: number;
  API_PREFIX: string;
  DATABASE_URL: string;
  JWT_SECRET: string;
  JWT_EXPIRES_IN: string;
  BCRYPT_SALT_ROUNDS: number;
  CORS_ORIGIN: string;
  RESTAURANT_NAME: string;
  TAX_RATE: number;
}

export const envValidationSchema = Joi.object<EnvVars, true>({
  // Entorno de ejecución
  NODE_ENV: Joi.string()
    .valid('development', 'production', 'test')
    .default('development'),

  // Puerto del servidor
  PORT: Joi.number()
    .integer()
    .min(1)
    .max(65535)
    .default(3000),

  // Prefijo de las rutas
  API_PREFIX: Joi.string()
    .pattern(/^\S+$/)
    .required(),

  // Base de datos PostgreSQL
  DATABASE_URL: Joi.string()
    .uri({ scheme: ['postgresql'] })
    .required(),

  // Autenticación JWT
  JWT_SECRET: Joi.string()
    .min(32)
    .required(),

  JWT_EXPIRES_IN: Joi.string()
    .pattern(/^[1-9]\d*[smhd]$/)
    .required(),

  // Seguridad de contraseñas
  BCRYPT_SALT_ROUNDS: Joi.number()
    .integer()
    .min(8)
    .max(14)
    .default(10),

  // CORS
  CORS_ORIGIN: Joi.string()
    .uri({ scheme: ['http', 'https'] })
    .required(),

  // Configuración del restaurante
  RESTAURANT_NAME: Joi.string()
    .min(3)
    .max(50)
    .required(),

  // Impuesto
  TAX_RATE: Joi.number()
    .min(0)
    .max(1)
    .required(),
});

export const envValidationOptions = {
  libraryOptions: {
    abortEarly: false,
    allowUnknown: true,
    convert: true,
  },
};
