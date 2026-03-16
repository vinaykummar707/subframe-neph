"use client";
/*
 * Documentation:
 * LoginFields — https://app.subframe.com/4b0e9e53aaff/library?component=LoginFields_7e7baff3-76cb-4559-b7aa-4fa96ef07c35
 */

import React from "react";
import * as SubframeUtils from "../utils";

interface LoginFieldsRootProps extends React.HTMLAttributes<HTMLDivElement> {
  emailField?: React.ReactNode;
  passwordField?: React.ReactNode;
  className?: string;
}

const LoginFieldsRoot = React.forwardRef<HTMLDivElement, LoginFieldsRootProps>(
  function LoginFieldsRoot(
    {
      emailField,
      passwordField,
      className,
      ...otherProps
    }: LoginFieldsRootProps,
    ref
  ) {
    return (
      <div
        className={SubframeUtils.twClassNames(
          "flex w-full flex-col items-start justify-between",
          className
        )}
        ref={ref}
        {...otherProps}
      >
        <div className="flex w-full flex-col items-center justify-center gap-4">
          <div className="flex w-full flex-col items-center justify-center gap-4">
            {emailField ? (
              <div className="flex w-full flex-col items-center justify-center gap-4">
                {emailField}
              </div>
            ) : null}
          </div>
          <div className="flex w-full flex-col items-center justify-center gap-4">
            {passwordField ? (
              <div className="flex w-full flex-col items-center justify-center gap-4">
                {passwordField}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    );
  }
);

export const LoginFields = LoginFieldsRoot;
