import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, useNavigate } from "react-router-dom";
import api, { getErrorMessage } from "../services/api.js";
import { registerSchema } from "../schemas/schemas.js";

export default function Register() {
  const navigate = useNavigate();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
  });

  async function onSubmit(values) {
    setServerError("");
    try {
      await api.post("/users/signup", values);
      navigate("/login");
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  }

  return (
    <div className="auth-page">
      <form className="card auth-card" onSubmit={handleSubmit(onSubmit)} noValidate>
        <h2>Create account</h2>

        {serverError && <p className="alert">{serverError}</p>}

        <label>Name</label>
        <input type="text" placeholder="Your name" {...register("name")} />
        {errors.name && <p className="error">{errors.name.message}</p>}

        <label>Email</label>
        <input type="email" placeholder="you@example.com" {...register("email")} />
        {errors.email && <p className="error">{errors.email.message}</p>}

        <label>Password</label>
        <input type="password" placeholder="Password" {...register("password")} />
        {errors.password && <p className="error">{errors.password.message}</p>}

        <label>Confirm password</label>
        <input type="password" placeholder="Confirm password" {...register("rePassword")} />
        {errors.rePassword && <p className="error">{errors.rePassword.message}</p>}

        <label>Date of birth</label>
        <input type="date" {...register("dateOfBirth")} />
        {errors.dateOfBirth && <p className="error">{errors.dateOfBirth.message}</p>}

        <label>Gender</label>
        <select {...register("gender")}>
          <option value="">Select gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>
        {errors.gender && <p className="error">{errors.gender.message}</p>}

        <button className="btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Creating..." : "Sign up"}
        </button>

        <p className="switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}
