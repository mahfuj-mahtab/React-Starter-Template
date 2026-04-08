import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/Button.jsx";
import { Input } from "@/components/ui/Input.jsx";
import { authApi } from "@/lib/api/endpoints.js";
import { getErrorMessage } from "@/lib/api/getErrorMessage.js";

const schema = z.object({
  token: z.string().min(1),
  password: z.string().min(6),
});

export default function ResetPassword() {
  const [params] = useSearchParams();
  const tokenFromUrl = params.get("token") || "";

  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm({ resolver: zodResolver(schema), defaultValues: { token: tokenFromUrl } });

  return (
    <div>
      <h1 className="text-xl font-semibold">Reset password</h1>
      <p className="mt-1 text-sm text-slate-600">Enter the token from your email.</p>

      <form
        className="mt-6 space-y-4"
        onSubmit={handleSubmit(async (values) => {
          try {
            await authApi.resetPassword(values);
            toast.success("Password updated");
          } catch (e) {
            toast.error(getErrorMessage(e, "Reset failed"));
          }
        })}
      >
        <Input
          label="Token"
          placeholder="Paste token"
          error={errors.token?.message}
          {...register("token")}
        />
        <Input
          label="New password"
          type="password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register("password")}
        />
        <Button className="w-full" loading={isSubmitting} type="submit">
          Update password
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
