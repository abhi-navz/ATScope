import { apiClient } from './axiosClient';

export async function analyzeResume({ resumeText, jobDescription }) {
  const response = await apiClient.post('/analyze', { resumeText, jobDescription });
  return response.data.data;
}