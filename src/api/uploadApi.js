import { apiClient } from './client';

export async function uploadFiles(files) {
  const formData = new FormData();

  files.forEach((file) => {
    formData.append('files', file);
  });

  const response = await apiClient.post('/uploads', formData);

  return response.data?.files || [];
}
