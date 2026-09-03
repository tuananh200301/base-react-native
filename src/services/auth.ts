import api from './api';

export interface Profile {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
}

export const authService = {
  getProfile: async (): Promise<Profile> => {
    const response = await api.get('/auth/profile');
    return response.data;
  },

  updateProfile: async (data: Partial<Profile>): Promise<Profile> => {
    const response = await api.post('/auth/update-profile', data);
    return response.data;
  },
};
