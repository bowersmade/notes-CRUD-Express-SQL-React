import { param } from 'express-validator';
import { validationMiddleware } from './common';

export const deleteNoteValidator = [
  param('id')
    .notEmpty()
    .withMessage('Id is required')
    .isNumeric()
    .withMessage('Id must be a number'),
  validationMiddleware,
];
