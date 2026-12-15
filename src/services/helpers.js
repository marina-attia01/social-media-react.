import { useEffect, useState } from "react";
import api from "./api.js";

export function getId(item) {
  return item?._id || item?.id;
}

// صاحب البوست أو الكومنت (الاسم بيختلف حسب الـ API)
export function getOwner(item) {
  const owner = item?.user || item?.commentCreator || item?.author || item?.creator;
  return typeof owner === "object" && owner !== null ? owner : { _id: owner };
}

export function formatDate(date) {
  if (!date) return "";
  return new Date(date).toLocaleString();
}

// الباك اند بيستقبل form-data عشان الصور
export function buildFormData(fields) {
  const formData = new FormData();
  Object.entries(fields).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      formData.append(key, value);
    }
  });
  return formData;
}

// بيجيب بيانات اليوزر الحالي مرة واحدة
export function useCurrentUser() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api
      .get("/users/profile-data")
      .then((res) => setUser(res.data.data.user || res.data.data))
      .catch(() => setUser(null));
  }, []);

  return user;
}
