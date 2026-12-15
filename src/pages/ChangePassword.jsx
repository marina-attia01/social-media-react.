import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import api, { getErrorMessage, saveToken } from "../services/api.js";
import { changePasswordSchema } from "../schemas/schemas.js";

export default function ChangePassword() {
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: { password: "", newPassword: "", confirmNewPassword: "" },
  });

  async function onSubmit(values) {
    setServerError("");
    setSuccess("");
    try {
      const res = await api.patch("/users/change-password", {
        password: values.password,
        newPassword: values.newPassword,
      });
      // السيرفر بيغير التوكن بعد تغيير الباسورد فلازم نحفظ الجديد
      const newToken = res.data?.data?.token;
      if (newToken) saveToken(newToken);
      setSuccess("Password changed successfully");
      reset();
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  }

  return (
    <div className="card form-card">
      <h2>Change password</h2>

      {serverError && <p className="alert">{serverError}</p>}
      {success && <p className="success">{success}</p>}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <label>Current password</label>
        <input type="password" {...register("password")} />
        {errors.password && <p className="error">{errors.password.message}</p>}

        <label>New password</label>
        <input type="password" {...register("newPassword")} />
        {errors.newPassword && <p className="error">{errors.newPassword.message}</p>}

        <label>Confirm new password</label>
        <input type="password" {...register("confirmNewPassword")} />
        {errors.confirmNewPassword && (
          <p className="error">{errors.confirmNewPassword.message}</p>
        )}

        <button className="btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : "Change password"}
        </button>
      </form>
    </div>
  );
}
