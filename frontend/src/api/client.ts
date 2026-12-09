import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL|| 'https://ders3-aqdo.onrender.com',
});
                                                                               

// Her istek gönderilmeden önce localStorage'daki token'ı başlığa ekler
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Yakalanan API hatalarını kullanıcıya gösterilecek tek bir cümleye çevirir
export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return 'Sunucuya ulaşılamadı.';
    }

    const status = error.response.status;
    if (status === 401) {
      return 'Giriş yapmalısınız.';
    }
    if (status === 403) {
      return 'Bu etkinlik size ait değil.';
    }
    if (status === 404) {
      return 'Kayıt bulunamadı.';
    }

    const data = error.response.data as {
      error?: { message?: string } | string;
      message?: string;
    };

    if (typeof data?.error === 'object' && data.error?.message) {
      return data.error.message;
    }
    if (typeof data?.error === 'string') {
      return data.error;
    }
    if (data?.message) {
      return data.message;
    }
  }

  return 'Beklenmeyen bir hata oluştu.';
}

export default apiClient;