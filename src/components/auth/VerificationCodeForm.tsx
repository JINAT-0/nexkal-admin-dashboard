"use client";

import React from "react";
import { Controller, useForm } from "react-hook-form";
import { AuthBackLink } from "./AuthBackLink";
import { AuthHeader } from "./AuthHeader";
import { OtpCodeInput } from "./OtpCodeInput";
import { SubmitButton } from "../ui/SubmitButton";

interface VerificationFormValues {
  code: string;
}

export function VerificationCodeForm() {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<VerificationFormValues>({
    defaultValues: {
      code: "",
    },
  });

  const onSubmit = (data: VerificationFormValues) => {
    console.log(data);
    reset({ code: "" });
  };

  return (
    <>
      <AuthBackLink href="/sign-in" label="camille@nexkal.app" theme="emerald" />

      <AuthHeader
        titlePrefix="Enter your"
        titleHighlight="6-digit code"
        subtitle="From your authenticator app. The code changes every 30 seconds."
        theme="emerald"
        className="mb-7"
      />

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <Controller
          name="code"
          control={control}
          rules={{
            required: "Enter the 6-digit verification code",
            pattern: {
              value: /^\d{6}$/,
              message: "Verification code must be 6 digits",
            },
          }}
          render={({ field }) => (
            <OtpCodeInput
              value={field.value}
              onChange={field.onChange}
              onBlur={field.onBlur}
              error={errors.code?.message}
            />
          )}
        />

        <SubmitButton
          theme="emerald"
          shape="pill"
          isSubmitting={isSubmitting}
          className="mt-6"
        >
          Verify &amp; sign in
        </SubmitButton>
      </form>

      <p className="mt-4.5 text-center text-[11.5px] sm:text-[12px] text-[#8A8F8B] leading-[1.6] max-w-[355px] mx-auto">
        Lost your device?{" "}
        <button
          type="button"
          className="font-semibold text-[#2E3430] hover:text-[#1D6744] transition-colors cursor-pointer"
        >
          Use a recovery code
        </button>{" "}
        · 5 wrong codes locks the account for 15 min
      </p>
    </>
  );
}
