import dotenv from 'dotenv';

dotenv.config();

/**
 * Environment configuration shared by the framework.
 */
export interface EnvironmentConfig {
  baseUrl: string;
  apiBaseUrl: string;
  environment: string;
  headless: boolean;
}

function requiredEnvironmentVariable(name: string): string {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }

  return value;
}

/**
 * Returns the validated application environment configuration.
 */
export function getEnvironmentConfig(): EnvironmentConfig {
  return {
    baseUrl: requiredEnvironmentVariable('BASE_URL'),
    apiBaseUrl: requiredEnvironmentVariable('API_BASE_URL'),
    environment: process.env.ENVIRONMENT ?? 'qa',
    headless: process.env.HEADLESS !== 'false',
  };
}

export const environmentConfig = getEnvironmentConfig();
