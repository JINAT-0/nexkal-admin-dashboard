"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { AuthBackLink } from "./AuthBackLink";
import { AuthHeader } from "./AuthHeader";
import { FormInput } from "../ui/FormInput";
import { SubmitButton } from "../ui/SubmitButton";

interface ForgotPasswordFormValues {
  email: string;
}

export function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormValues>({
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = (data: ForgotPasswordFormValues) => {
    console.log(data);
    reset({ email: "" });
  };

  return (
    <>
      <AuthBackLink href="/sign-in" label="Back to sign in" theme="emerald" />

      <AuthHeader
        titlePrefix="Reset your"
        titleHighlight="password"
        subtitle="We'll email a link to your work address. It works once and expires in 30 minutes."
        theme="emerald"
        className="mb-6"
      />

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <FormInput
          id="work-email"
          label="Work email"
          type="email"
          placeholder="camille@nexkal.app"
          theme="emerald"
          error={errors.email?.message}
          registration={register("email", {
            required: "Work email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid work email",
            },
          })}
        />

        <SubmitButton
          theme="emerald"
          shape="pill"
          isSubmitting={isSubmitting}
          className="mt-5"
        >
          Send reset link
        </SubmitButton>
      </form>
    </>
  );
}
