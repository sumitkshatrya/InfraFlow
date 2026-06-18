import { AppGraphPayload, AppSummary } from '../types';

const baseUrl = '/api';

const handleResponse = async <T>(response: Response): Promise<T> => {
  if (!response.ok) {
    let errorMessage = 'Failed to fetch';
    try {
      const data = await response.json();
      errorMessage = data.error || data.message || errorMessage;
    } catch {
      errorMessage = `HTTP ${response.status}: ${response.statusText}`;
    }
    throw new Error(errorMessage);
  }
  try {
    return await response.json();
  } catch {
    throw new Error('Invalid response format');
  }
};

export const fetchApps = async (): Promise<AppSummary[]> => {
  const response = await fetch(`${baseUrl}/apps`);
  return handleResponse<AppSummary[]>(response);
};

export const fetchAppGraph = async (appId: string): Promise<AppGraphPayload> => {
  if (!appId) {
    throw new Error('App ID is required');
  }
  const response = await fetch(`${baseUrl}/apps/${appId}/graph`);
  return handleResponse<AppGraphPayload>(response);
};
