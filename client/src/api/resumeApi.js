import { apiClient } from './axiosClient';

export async function uploadResume(file) {
  const formData = new FormData();
  formData.append('resume', file);

  const response = await apiClient.post('/resume/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });

  return response.data.data;
}