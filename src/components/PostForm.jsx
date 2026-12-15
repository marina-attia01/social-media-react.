import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { postSchema } from "../schemas/schemas.js";
import { getErrorMessage } from "../services/api.js";

// بنستخدمه للـ create والـ update
export default function PostForm({ defaultBody = "", submitLabel, onSubmit, onCancel }) {
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(postSchema),
    defaultValues: { body: defaultBody },
  });

  async function submit(values) {
    setServerError("");
    try {
      const image = values.image?.[0];
      await onSubmit({ body: values.body, image });
      reset({ body: "" });
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} noValidate>
      {serverError && <p className="alert">{serverError}</p>}

      <textarea rows="3" placeholder="What's on your mind?" {...register("body")} />
      {errors.body && <p className="error">{errors.body.message}</p>}

      <input type="file" accept="image/*" {...register("image")} />

      <div className="row">
        <button className="btn" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : submitLabel}
        </button>
        {onCancel && (
          <button className="btn btn-outline" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
