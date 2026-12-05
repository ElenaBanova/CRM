import Joi from "joi";

export const groupValidatorSchema = Joi.object({
    name: Joi.string().trim().regex(/^[А-ЯЄЇІҐа-яєїіґA-Za-z0-9\s\-_]{2,10}$/i).messages({
        'string.empty': 'Group name cannot be empty or consist of spaces only.',
        'string.pattern.base': 'Invalid characters in the group name. Cannot save.'
    })
})