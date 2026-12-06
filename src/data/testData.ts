import { env } from '../utils/env';


export const users = {
  valid: { username: env.username, password: env.password },
  invalidPassword: { username: env.username, password: 'wrong_password' },
  unknown: { username: 'nobody', password: env.password },
};

export const practiceUsers = {
  valid:         { username: 'student',   password: 'Password123' },
  wrongUsername: { username: 'wronguser', password: 'Password123' },
  wrongPassword: { username: 'student',   password: 'wrongpass' },
};

export const practiceErrors = {
  username: 'Your username is invalid!',
  password: 'Your password is invalid!',
};