import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({

  timeout: 60000,
  use: {
    headless: false,
    baseURL: process.env.BASE_URL,
    viewport: null,
    acceptDownloads: true,

    launchOptions: {
      args: ['--start-maximized'],
    },

  },

});