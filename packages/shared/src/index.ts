export const SERVICE_NAME = 'ardtire-governance-platform' as const;
export const API_TITLE = 'Ardtire Governance API' as const;
export const API_VERSION = '0.1.0' as const;
export const ARCHITECTURE_STYLE = 'modular monolith with bounded contexts' as const;

export type EnvironmentName = 'development' | 'test' | 'staging' | 'production';

export interface HealthResponse {
  status: 'ok';
  service: typeof SERVICE_NAME;
  version: typeof API_VERSION;
}

export interface MetaResponse {
  name: typeof API_TITLE;
  version: typeof API_VERSION;
  architecture: typeof ARCHITECTURE_STYLE;
  environment: EnvironmentName;
}

export function getHealthResponse(): HealthResponse {
  return {
    status: 'ok',
    service: SERVICE_NAME,
    version: API_VERSION
  };
}

export function getMetaResponse(environment: string): MetaResponse {
  if (
    environment !== 'development' &&
    environment !== 'test' &&
    environment !== 'staging' &&
    environment !== 'production'
  ) {
    throw new Error(`Unsupported environment: ${environment}`);
  }

  return {
    name: API_TITLE,
    version: API_VERSION,
    architecture: ARCHITECTURE_STYLE,
    environment
  };
}
