"use client";

import React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { AuthHeader } from "./AuthHeader";
import { FormInput } from "../ui/FormInput";
import { SubmitButton } from "../ui/SubmitButton";

interface SignInFormValues {
  email: string;
  password: string;
}

export function SignInForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInFormValues>({
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: SignInFormValues) => {
    console.log(data);
  };

  return (
    <>
      <AuthHeader
        titlePrefix="Sign in to"
        titleHighlight="admin"
        subtitle="Restricted to the Nexkal team. Every action is logged."
        theme="coral"
        prefixBold
        className="mb-7"
      />

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
        <FormInput
          id="work-email"
          label="Work email"
          type="email"
          placeholder="camille@nexkal.app"
          theme="coral"
          error={errors.email?.message}
          registration={register("email", {
            required: "Work email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid work email",
            },
          })}
        />

        <FormInput
          id="password"
          label="Password"
          type="password"
          placeholder="••••••••"
          theme="coral"
          error={errors.password?.message}
          registration={register("password", {
            required: "Password is required",
          })}
          rightAdornment={
            <Link
              href="/forgot-password"
              className="text-[13px] font-medium text-zinc-400 hover:text-[#EB4B44] transition-colors select-none"
            >
              Forgot?
            </Link>
          }
        />

        <SubmitButton
          theme="coral"
          shape="rounded"
          isSubmitting={isSubmitting}
          className="mt-2"
        >
          Continue
        </SubmitButton>
      </form>

      <div className="mt-8 flex items-center justify-center gap-2 text-zinc-400 text-[12px] font-normal">
        <svg
          aria-hidden="true"
          className="w-3.5 h-3.5 stroke-zinc-400 fill-none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polygon points="12 2 21.5 7.5 21.5 16.5 12 22 2.5 16.5 2.5 7.5 12 2" />
        </svg>
        <span>Two-step verification is required for every admin</span>
      </div>
    </>
  );
}
