"use client";
/*
 * Documentation:
 * CreateAccountFields — https://app.subframe.com/4b0e9e53aaff/library?component=CreateAccountFields_80789d3b-ecaf-409d-8a0f-8ed1084675be
 */

import React from "react";
import * as SubframeUtils from "../utils";

interface CreateAccountFieldsRootProps
  extends React.HTMLAttributes<HTMLDivElement> {
  firstNameField?: React.ReactNode;
  lastNameField?: React.ReactNode;
  phoneField?: React.ReactNode;
  emailField?: React.ReactNode;
  passwordField?: React.ReactNode;
  className?: string;
}

const CreateAccountFieldsRoot = React.forwardRef<
  HTMLDivElement,
  CreateAccountFieldsRootProps
>(function CreateAccountFieldsRoot(
  {
    firstNameField,
    lastNameField,
    phoneField,
    emailField,
    passwordField,
    className,
    ...otherProps
  }: CreateAccountFieldsRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "flex w-full flex-col items-center justify-center gap-4",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      <div className="flex w-full items-center gap-2">
        {firstNameField ? (
          <div className="flex grow shrink-0 basis-0 items-center gap-2">
            {firstNameField}
          </div>
        ) : null}
        {lastNameField ? (
          <div className="flex grow shrink-0 basis-0 items-center gap-2">
            {lastNameField}
          </div>
        ) : null}
      </div>
      {phoneField ? (
        <div className="flex w-full flex-col items-center justify-center gap-4">
          {phoneField}
        </div>
      ) : null}
      {emailField ? (
        <div className="flex w-full flex-col items-center justify-center gap-4">
          {emailField}
        </div>
      ) : null}
      {passwordField ? (
        <div className="flex w-full flex-col items-center justify-center gap-4">
          {passwordField}
        </div>
      ) : null}
    </div>
  );
});

export const CreateAccountFields = CreateAccountFieldsRoot;
