import axios from "axios";

// الـ base url بتاع الـ API
const api = axios.create({
  baseURL: "https://route-posts.routemisr.com",
});

// أي request بيروح، بنحط فيه التوكن لو موجود
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

// ---------- دوال مساعدة صغيرة ----------

export function getToken() {
  return localStorage.getItem("token");
}

export function saveToken(token) {
  localStorage.setItem("token", token);
}

export function logout() {
  localStorage.removeItem("token");
}

// بيطلع رسالة الخطأ من رد السيرفر
export function getErrorMessage(error) {
  const data = error.response?.data;
  if (!data) return "Something went wrong, check your internet";
  if (Array.isArray(data.errors) && data.errors.length > 0) {
    return data.errors.join(" - ");
  }
  return data.message || "Something went wrong";
}

// الرد بيكون { success, message, data } فبنجيب اللستة من جوه data
// ممكن تكون data.posts أو data نفسها، فبنجرب الاتنين
export function pickList(res, key) {
  const data = res.data?.data;
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.[key])) return data[key];
  return [];
}
