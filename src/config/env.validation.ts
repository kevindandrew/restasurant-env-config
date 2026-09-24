import Joi from 'joi';

export const enValidationSchema = Joi.object({
    NODE_ENV: Joi.string()
    .valid('development','production', 'test')
    .default('development'),

    PORT: Joi.number()
    .integer()
    .min(1)
    .max(65535)
    .default(3000),

   DATABASE_URL: Joi.string()
    .required()
    .pattern(/^postgresql:\/\//),

    JWT_SECRET: Joi.string()
    .required()
    .min(32),

    JWT_EXPIRES_IN: Joi.string()
    .required()
    .pattern(/^\d+(s|m|h|d)$/),

    BCRYPT_SALT_ROUNDS: Joi.number()
    .integer()
    .min(8)
    .max(14)
    .default(10),

    CORS_ORIGIN: Joi.string()
    .uri()
    .required(),

    RESTAURANT_NAME: Joi.string()
    .min(3)
    .max(50)
    .required(),

    TAX_RATE: Joi.number()
    .min(0)
    .max(1)
    .required(),

}).unknown(true);