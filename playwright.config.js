import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests',
  use: { baseURL: 'http://127.0.0.1:4173', launchOptions: { executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe' }, trace: 'retain-on-failure' },
  webServer: { command: 'npm.cmd run preview -- --port 4173', url: 'http://127.0.0.1:4173', reuseExistingServer: true },
  reporter: 'list',
});
