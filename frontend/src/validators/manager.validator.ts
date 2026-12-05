import Joi from "joi";

export const loginValidatorSchema = Joi.object({
    email: Joi.string().email().required(),
    name: Joi.string()
        .trim()
        .min(2)
        .max(30)
        .regex(/^[А-ЯЄЇІҐA-Z][А-ЯЄЇІҐа-яєїіґA-Za-z'’\- ]*$/)
        .messages({
            'string.pattern.base': 'Name must start with a capital letter and contain only letters, hyphen or apostrophe',
            'string.min': 'Name must be at least 2 characters',
            'string.max': 'Name must be at most 30 characters',
        }),
    surname: Joi.string()
        .trim()
        .min(2)
        .max(30)
        .regex(/^[А-ЯЄЇІҐA-Z][А-ЯЄЇІҐа-яєїіґA-Za-z'’\- ]*$/)
        .messages({
            'string.pattern.base': 'Surname must start with a capital letter and contain only letters, hyphen or apostrophe',
            'string.min': 'Surname must be at least 2 characters',
            'string.max': 'Surname must be at most 30 characters',
        }),
})
