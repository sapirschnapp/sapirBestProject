import { celebrate, Joi, Segments } from 'celebrate';

export const createOrderValidator = celebrate({
  [Segments.BODY]: Joi.object().keys({
    userId: Joi.number().required(),
    items: Joi.array().items(
      Joi.object().keys({
        productId: Joi.number().required(),
        quantity: Joi.number().required(),
      })
    ).required(),
  }),
});

export const updateOrderStatusValidator = celebrate({
  [Segments.BODY]: Joi.object().keys({
    status: Joi.string().valid('pending', 'completed', 'canceled').required(),
  }),
});
