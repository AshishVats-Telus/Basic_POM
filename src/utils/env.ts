import dotenv from 'dotenv';

dotenv.config({ quiet: true });

export const env = {
  baseUrl: process.env.BASE_URL ?? 'https://the-internet.herokuapp.com',
  username: process.env.APP_USERNAME ?? 'tomsmith',
  password: process.env.APP_PASSWORD ?? 'SuperSecretPassword!',
};
