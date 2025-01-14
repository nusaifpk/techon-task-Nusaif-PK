import Joi from "joi";

export const joiSaleSchema = Joi.object({
    date: Joi.string(),
    person: Joi.string(),
    branch: Joi.string(),
    amount: Joi.number(),
    note: Joi.string(),
})