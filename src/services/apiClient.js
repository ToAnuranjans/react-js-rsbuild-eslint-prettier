import { currentUrls } from '../config/urls';

const defaultHeaders = {
  Accept: 'application/json',
};

const buildUrl = (endpoint) => {
  const trimmed = endpoint.replace(/^\//, '');
  return `${currentUrls.apiBaseUrl}/${trimmed}`;
};

export const getJson = async (endpoint) => {
  const response = await fetch(buildUrl(endpoint), {
    headers: defaultHeaders,
  });

  if (!response.ok) {
    const error = new Error(`Request failed with status ${response.status}`);
    error.status = response.status;
    throw error;
  }

  return response.json();
};

export default {
  getJson,
};
