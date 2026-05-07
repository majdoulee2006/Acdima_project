import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      switch (error.response.status) {
        case 401: 
          localStorage.removeItem("auth_token");
          if (typeof window !== "undefined") {
            window.location.href = "/login";
          }
          break;
        case 403:
          console.error("ليس لديك صلاحية للقيام بهذا الإجراء");
          break;
        case 422:
          console.error("بيانات غير صالحة", error.response.data.errors);
          break;
        case 500:
          console.error("خطأ داخلي في الخادم");
          break;
        default:
          console.error("حدث خطأ غير متوقع", error.response.data.message);
      }
    } else if (error.request) {
      console.error("لا يمكن الاتصال بالخادم. تحقق من اتصالك");
    }
    return Promise.reject(error);
  },
);

base

export default api;