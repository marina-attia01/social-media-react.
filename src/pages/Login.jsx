import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import api, { getErrorMessage, saveToken } from "../services/api.js";
import { loginSchema } from "../schemas/schemas.js";

export default function Login() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmit(values) {
    setServerError("");
    try {
      let res;
      try {
        res = await api.post("/users/signin", values);
      } catch (firstError) {
        // الدوكيومنتيشن بتقول إن الـ signin بيقبل login/email/username
        // فلو السيرفر رفض الشكل الأول بنجرب بحقل login
        const status = firstError.response?.status;
        if (status === 400 || status === 422) {
          res = await api.post("/users/signin", {
            login: values.email,
            password: values.password,
          });
        } else {
          throw firstError;
        }
      }
      saveToken(res.data.data.token);
      navigate("/");
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  }

  return (
    <div className="auth-page">
      <form className="card auth-card" onSubmit={handleSubmit(onSubmit)} noValidate>
        <h2>Login</h2>

        {serverError && <p className="alert">{serverError}</p>}

        <label>Email</label>
        <input type="email" placeholder="you@example.com" {...register("email")} />
        {errors.email && <p className="error">{errors.email.message}</p>}

        <label>Password</label>
        <input type="password" placeholder="Password" {...register("password")} />
        {errors.password && <p className="error">{errors.password.message}</p>}

        <button className="btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "Login"}
        </button>

        <p className="switch">
          Don't have an account? <Link to="/register">Sign up</Link>
        </p>
      </form>
    </div>
  );
}
