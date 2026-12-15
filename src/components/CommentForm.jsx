import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { commentSchema } from "../schemas/schemas.js";
import { getErrorMessage } from "../services/api.js";

// بنستخدمه للـ create والـ update بتاع الكومنت
export default function CommentForm({ defaultContent = "", submitLabel, onSubmit, onCancel }) {
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(commentSchema),
    defaultValues: { content: defaultContent },
  });

  async function submit(values) {
    setServerError("");
    try {
      await onSubmit(values.content);
      reset({ content: "" });
    } catch (error) {
      setServerError(getErrorMessage(error));
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} noValidate>
      {serverError && <p className="alert">{serverError}</p>}

      <input type="text" placeholder="Write a comment..." {...register("content")} />
      {errors.content && <p className="error">{errors.content.message}</p>}

      <div className="row">
        <button className="btn btn-small" type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Saving..." : submitLabel}
        </button>
        {onCancel && (
          <button className="btn btn-small btn-outline" type="button" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
