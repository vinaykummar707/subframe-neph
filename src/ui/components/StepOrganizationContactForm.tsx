"use client";
/*
 * Documentation:
 * StepOrganizationContactForm — https://app.subframe.com/4b0e9e53aaff/library?component=StepOrganizationContactForm_99b26d06-ba5e-4a77-bd69-16fa1b3a5048
 */

import React from "react";
import * as SubframeUtils from "../utils";

interface StepOrganizationContactFormRootProps
  extends React.HTMLAttributes<HTMLDivElement> {
  organizationNameField?: React.ReactNode;
  phoneField?: React.ReactNode;
  emailField?: React.ReactNode;
  className?: string;
}

const StepOrganizationContactFormRoot = React.forwardRef<
  HTMLDivElement,
  StepOrganizationContactFormRootProps
>(function StepOrganizationContactFormRoot(
  {
    organizationNameField,
    phoneField,
    emailField,
    className,
    ...otherProps
  }: StepOrganizationContactFormRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "flex h-full w-full flex-col items-center justify-center gap-4",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      {organizationNameField ? (
        <div className="flex w-full flex-col items-center justify-center gap-4">
          {organizationNameField}
        </div>
      ) : null}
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
    </div>
  );
});

export const StepOrganizationContactForm = StepOrganizationContactFormRoot;
