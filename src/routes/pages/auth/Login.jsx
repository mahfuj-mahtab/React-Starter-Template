import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/Button.jsx";
import { Input } from "@/components/ui/Input.jsx";
import { getErrorMessage } from "@/lib/api/getErrorMessage.js";
import { useAppDispatch } from "@/store/hooks.js";
import { login } from "@/store/thunks/authThunks.js";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/app";
  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm({ resolver: zodResolver(schema) });

  return (
    <div>
      <h1 className="text-xl font-semibold">Sign in</h1>
      <p className="mt-1 text-sm text-slate-600">Use your account credentials.</p>

      <form
        className="mt-6 space-y-4"
        onSubmit={handleSubmit(async (values) => {
          try {
            await dispatch(login(values)).unwrap();
            toast.success("Welcome back");
            navigate(from, { replace: true });
          } catch (e) {
            toast.error(getErrorMessage(e, "Login failed"));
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
        <Input
          label="Password"
          type="password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register("password")}
        />
        <Button className="w-full" loading={isSubmitting} type="submit">
          Sign in
        </Button>
      </form>

      <div className="mt-4 flex items-center justify-between text-sm">
        <Link className="text-slate-700 hover:text-slate-900" to="/forgot-password">
          Forgot password?
        </Link>
        <Link className="text-slate-700 hover:text-slate-900" to="/register">
          Create account
        </Link>
      </div>
    </div>
  );
}
