import React from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/Button.jsx";
import { Input } from "@/components/ui/Input.jsx";
import { authApi } from "@/lib/api/endpoints.js";
import { getErrorMessage } from "@/lib/api/getErrorMessage.js";

const schema = z.object({
  email: z.string().email(),
});

export default function ForgotPassword() {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm({ resolver: zodResolver(schema) });

  return (
    <div>
      <h1 className="text-xl font-semibold">Forgot password</h1>
      <p className="mt-1 text-sm text-slate-600">We’ll send a reset link if the email exists.</p>

      <form
        className="mt-6 space-y-4"
        onSubmit={handleSubmit(async (values) => {
          try {
            await authApi.forgotPassword(values);
            toast.success("If the email exists, a reset link was sent");
          } catch (e) {
            toast.error(getErrorMessage(e, "Request failed"));
          }
        })}
      >
        <Input
          label="Email"
          type="email"
          placeholder="you@company.com"
          error={errors.email?.message}
          {...register("email")}
        />
        <Button className="w-full" loading={isSubmitting} type="submit">
          Send reset link
        </Button>
      </form>

      <div className="mt-4 text-sm">
        <Link className="text-slate-700 hover:text-slate-900" to="/login">
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
