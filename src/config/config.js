// App configuration using environment variables
export const config = {
  // API Configuration
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  APP_ENV: import.meta.env.VITE_APP_ENV || 'development',
  
  // Development Mock Credentials
  MOCK_EMAIL: import.meta.env.VITE_MOCK_EMAIL || 'admin@test.com',
  MOCK_PASSWORD: import.meta.env.VITE_MOCK_PASSWORD || 'password',
  
  // App Information
  APP_NAME: import.meta.env.VITE_APP_NAME || 'Logbook System',
  APP_VERSION: import.meta.env.VITE_APP_VERSION || '1.0.0',
  
  // Helper functions
  isDevelopment: () => import.meta.env.DEV || import.meta.env.VITE_APP_ENV === 'development',
  isProduction: () => import.meta.env.PROD || import.meta.env.VITE_APP_ENV === 'production',
}