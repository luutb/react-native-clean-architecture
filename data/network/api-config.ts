import axios, { AxiosError, AxiosInstance, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

// Hàm lấy token (có thể từ AsyncStorage hoặc Redux)
const getToken = async (): Promise<string | null> => {
  // ví dụ:
  // return await AsyncStorage.getItem('access_token');
  return 'your_access_token';
};

const axiosClient: AxiosInstance = axios.create({
  baseURL: 'https://your-api.com/v1', // URL gốc API
  timeout: 10000, // 10s
  headers: {
    'Content-Type': 'application/json',
  },
});

// 🛠 Request interceptor
axiosClient.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    const token = await getToken();
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // Có thể thêm ngôn ngữ, device info...
    // config.headers['Accept-Language'] = 'vi';
    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// 🛠 Response interceptor
axiosClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response.data; // chỉ trả về data
  },
  async (error: AxiosError) => {
    if (error.response) {
      const status = error.response.status;
      const data: any = error.response.data;

      switch (status) {
        case 400:
          console.warn('Bad request:', data.message || data);
          break;
        case 401:
          console.warn('Unauthorized - cần login lại');
          // Có thể refresh token ở đây
          break;
        case 403:
          console.warn('Forbidden');
          break;
        case 404:
          console.warn('Not Found');
          break;
        case 500:
          console.error('Server Error');
          break;
      }
    } else if (error.request) {
      console.error('Không có phản hồi từ server:', error.message);
    } else {
      console.error('Lỗi setup request:', error.message);
    }

    return Promise.reject(error);
  }
);

export default axiosClient;
