import { body } from 'express-validator';
const alphaError = 'can only contain letters';
const lengthError = 'cannot be shorter than 3 characters';

//validation rules for user data
const validateRegistration = [
  body('f_name')
    .trim()
    .isAlpha()
    .withMessage(`First Name ${alphaError}`)
    .isLength({ min: 3, max: 10 })
    .withMessage(`First Name ${lengthError}`),
  body('l_name')
    .trim()
    .optional({ values: 'falsy' })
    .isAlpha()
    .withMessage(`Last Name ${alphaError}`)
    .isLength({ min: 3, max: 10 })
    .withMessage(`Last Name ${lengthError}`),
  body('email').trim().isEmail().withMessage(`Incorrect email`),
  body('pass')
    .isStrongPassword({
      minLength: 8,
      minLowercase: 1,
      minUppercase: 1,
      minNumbers: 1,
      minSymbols: 1,
    })
    .withMessage(
      `Password Must include 1 lowercase & uppercase characters, 1 number and 1 symbol`
    ),
  body('c_pass')
    .custom((currentPass, { req }) => currentPass === req.body.pass)
    .withMessage('Passwords do not match'),
];

const validateLogin = [
  body('username')
    .trim()
    .isEmail()
    .withMessage(`Email should follow the syntax address@something.com`),
  body('password')
    .custom((value) => {
      if (value.length < 8) return Promise.reject('Password is too short');
      else return Promise.resolve();
    })
    .isStrongPassword({
      minLowercase: 1,
      minNumbers: 1,
      minUppercase: 1,
      minSymbols: 1,
    })
    .withMessage(
      'Password must contain 1 lowercase and uppercase letter,1 symbol and 1 number'
    ),
];

const validateFolder = [
  body('folder')
    .notEmpty()
    .withMessage('Folder name cannot be empty')
    .trim()
    .isAlpha()
    .withMessage('Folder name must only contain letters'),
];
export { validateRegistration, validateLogin, validateFolder };
