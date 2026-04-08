import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/Button.jsx";
import { Input } from "@/components/ui/Input.jsx";
import { getErrorMessage } from "@/lib/api/getErrorMessage.js";
import { useAppDispatch } from "@/store/hooks.js";
import { register as registerThunk } from "@/store/thunks/authThunks.js";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
});

export default function Register() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm({ resolver: zodResolver(schema) });

  return (
    <div>
      <h1 className="text-xl font-semibold">Create account</h1>
      <p className="mt-1 text-sm text-slate-600">
        Start with a single tenant, add features as needed.
      </p>

      <form
        className="mt-6 space-y-4"
        onSubmit={handleSubmit(async (values) => {
          try {
            await dispatch(registerThunk(values)).unwrap();
            toast.success("Account created");
            navigate("/app", { replace: true });
          } catch (e) {
            toast.error(getErrorMessage(e, "Registration failed"));
          }
        })}
      >
        <Input
          label="Name"
          placeholder="Your name"
          error={errors.name?.message}
          {...register("name")}
        />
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
          Create account
        </Button>
      </form>

      <div className="mt-4 text-sm">
        <Link className="text-slate-700 hover:text-slate-900" to="/login">
          Already have an account? Sign in
        </Link>
      </div>
    </div>
  );
}
