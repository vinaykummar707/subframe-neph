"use client";
/*
 * Documentation:
 * OnboardingLayout — https://app.subframe.com/4b0e9e53aaff/library?component=OnboardingLayout_6dc56900-26e8-4600-9329-498dc3f8912d
 */

import React from "react";
import * as SubframeUtils from "../utils";

interface OnboardingLayoutRootProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  form?: React.ReactNode;
  submitButton?: React.ReactNode;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  className?: string;
}

const OnboardingLayoutRoot = React.forwardRef<
  HTMLDivElement,
  OnboardingLayoutRootProps
>(function OnboardingLayoutRoot(
  {
    form,
    submitButton,
    title,
    subtitle,
    className,
    ...otherProps
  }: OnboardingLayoutRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "flex flex-col items-center justify-center gap-2 bg-neutral-100 h-screen w-screen",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      <div className="flex w-96 flex-col items-start justify-center gap-6 rounded-md border border-solid border-neutral-border bg-default-background px-6 py-6">
        <div className="flex flex-col items-start justify-center gap-1">
          {title ? (
            <span className="text-heading-2 font-heading-2 text-default-font">
              {title}
            </span>
          ) : null}
          {subtitle ? (
            <span className="text-caption font-caption text-subtext-color">
              {subtitle}
            </span>
          ) : null}
        </div>
        {form ? (
          <div className="flex w-full flex-col items-start justify-between">
            {form}
          </div>
        ) : null}
        {submitButton ? (
          <div className="flex w-full flex-col items-start justify-between">
            {submitButton}
          </div>
        ) : null}
      </div>
    </div>
  );
});

export const OnboardingLayout = OnboardingLayoutRoot;
