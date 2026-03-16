"use client";
/*
 * Documentation:
 * StepHospitalContactForm — https://app.subframe.com/4b0e9e53aaff/library?component=StepHospitalContactForm_5d611b41-609e-4ba2-9537-76f4cc430e1f
 */

import React from "react";
import * as SubframeUtils from "../utils";

interface StepHospitalContactFormRootProps
  extends React.HTMLAttributes<HTMLDivElement> {
  organizationNameField?: React.ReactNode;
  phoneField?: React.ReactNode;
  emailField?: React.ReactNode;
  addressField?: React.ReactNode;
  pincodeField?: React.ReactNode;
  branchName?: React.ReactNode;
  className?: string;
}

const StepHospitalContactFormRoot = React.forwardRef<
  HTMLDivElement,
  StepHospitalContactFormRootProps
>(function StepHospitalContactFormRoot(
  {
    organizationNameField,
    phoneField,
    emailField,
    addressField,
    pincodeField,
    branchName,
    className,
    ...otherProps
  }: StepHospitalContactFormRootProps,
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
      {branchName ? (
        <div className="flex w-full flex-col items-center justify-center gap-4">
          {branchName}
        </div>
      ) : null}
      {emailField ? (
        <div className="flex w-full flex-col items-center justify-center gap-4">
          {emailField}
        </div>
      ) : null}
      {addressField ? (
        <div className="flex w-full flex-col items-center justify-center gap-4">
          {addressField}
        </div>
      ) : null}
      <div className="flex w-full items-center justify-center gap-2">
        {pincodeField ? (
          <div className="flex grow shrink-0 basis-0 flex-col items-center justify-center gap-4">
            {pincodeField}
          </div>
        ) : null}
        {phoneField ? (
          <div className="flex grow shrink-0 basis-0 flex-col items-center justify-center gap-4">
            {phoneField}
          </div>
        ) : null}
      </div>
    </div>
  );
});

export const StepHospitalContactForm = StepHospitalContactFormRoot;
