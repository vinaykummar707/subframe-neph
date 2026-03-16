"use client";
/*
 * Documentation:
 * CreateAccountFields — https://app.subframe.com/4b0e9e53aaff/library?component=CreateAccountFields_80789d3b-ecaf-409d-8a0f-8ed1084675be
 */

import React from "react";
import * as SubframeUtils from "../utils";

interface CreateAccountFieldsRootProps extends React.HTMLAttributes<HTMLDivElement> {
  first_nameField?: React.ReactNode;
  last_nameField?: React.ReactNode;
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
    first_nameField,
    last_nameField,
    phoneField,
    emailField,
    passwordField,
    className,
    ...otherProps
  }: CreateAccountFieldsRootProps,
  ref,
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "flex w-full flex-col items-center justify-center gap-4",
        className,
      )}
      ref={ref}
      {...otherProps}
    >
      <div className="flex w-full items-center gap-2">
        {first_nameField ? (
          <div className="flex grow shrink-0 basis-0 items-center gap-2">
            {first_nameField}
          </div>
        ) : null}
        {last_nameField ? (
          <div className="flex grow shrink-0 basis-0 items-center gap-2">
            {last_nameField}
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
