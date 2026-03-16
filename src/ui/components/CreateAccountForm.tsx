"use client";
/*
 * Documentation:
 * CreateAccountForm — https://app.subframe.com/4b0e9e53aaff/library?component=CreateAccountForm_696657c9-9266-4d1f-9a17-0a9edda546c1
 */

import React from "react";
import * as SubframeUtils from "../utils";

interface CreateAccountFormRootProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  logo?: string;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  formFields?: React.ReactNode;
  submitButton?: React.ReactNode;
  className?: string;
}

const CreateAccountFormRoot = React.forwardRef<
  HTMLDivElement,
  CreateAccountFormRootProps
>(function CreateAccountFormRoot(
  {
    logo,
    title,
    subtitle,
    formFields,
    submitButton,
    className,
    ...otherProps
  }: CreateAccountFormRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "flex w-96 flex-col items-start gap-6 bg-default-background",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      {logo ? (
        <img className="h-12 w-12 flex-none object-cover" src={logo} />
      ) : null}
      <div className="flex w-full flex-col items-start gap-6">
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
        {formFields ? (
          <div className="flex w-full flex-col items-start justify-between">
            {formFields}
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

export const CreateAccountForm = CreateAccountFormRoot;
