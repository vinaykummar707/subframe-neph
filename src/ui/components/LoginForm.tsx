"use client";
/*
 * Documentation:
 * LoginForm — https://app.subframe.com/4b0e9e53aaff/library?component=LoginForm_b0702c9f-ecda-4e46-bf08-398bc187f0ef
 */

import React from "react";
import * as SubframeUtils from "../utils";

interface LoginFormRootProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  logo?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  loginFields?: React.ReactNode;
  submitButton?: React.ReactNode;
  className?: string;
}

const LoginFormRoot = React.forwardRef<HTMLDivElement, LoginFormRootProps>(
  function LoginFormRoot(
    {
      logo,
      title,
      description,
      loginFields,
      submitButton,
      className,
      ...otherProps
    }: LoginFormRootProps,
    ref
  ) {
    return (
      <div
        className={SubframeUtils.twClassNames(
          "flex w-96 flex-col items-start gap-6",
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
            {description ? (
              <span className="text-caption font-caption text-subtext-color">
                {description}
              </span>
            ) : null}
          </div>
          {loginFields ? (
            <div className="flex w-full flex-col items-start gap-6">
              {loginFields}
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
  }
);

export const LoginForm = LoginFormRoot;
