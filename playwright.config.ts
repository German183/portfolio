import { defineConfig, devices } from '@playwright/test'

const isCI = !!process.env.CI
const url = 'http://localhost:3000'

export default defineConfig({
  testDir: './tests/e2e',
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  reporter: 'list',
  use: {
    baseURL: url,
    // Edge ya viene con Windows y con los runners de GitHub: no hay que descargar navegadores.
    channel: 'msedge',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'celular',
      use: { ...devices['Pixel 7'], viewport: { width: 360, height: 640 } },
    },
    {
      name: 'escritorio',
      use: { ...devices['Desktop Chrome'], channel: 'msedge' },
    },
  ],
  webServer: {
    // En CI se prueba el sitio ya generado; en local, el servidor de desarrollo (si ya está abierto, lo reutiliza).
    command: isCI ? 'npm run preview' : 'npm run dev',
    url,
    reuseExistingServer: !isCI,
    timeout: 180_000,
  },
})
