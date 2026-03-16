"use client";
/*
 * Documentation:
 * HospitalContactForm — https://app.subframe.com/4b0e9e53aaff/library?component=HospitalContactForm_5d611b41-609e-4ba2-9537-76f4cc430e1f
 */

import React from "react";
import * as SubframeUtils from "../utils";

interface HospitalContactFormRootProps
  extends React.HTMLAttributes<HTMLDivElement> {
  organizationNameField?: React.ReactNode;
  phoneField?: React.ReactNode;
  emailField?: React.ReactNode;
  addressField?: React.ReactNode;
  pincodeField?: React.ReactNode;
  organizationSelection?: React.ReactNode;
  className?: string;
}

const HospitalContactFormRoot = React.forwardRef<
  HTMLDivElement,
  HospitalContactFormRootProps
>(function HospitalContactFormRoot(
  {
    organizationNameField,
    phoneField,
    emailField,
    addressField,
    pincodeField,
    organizationSelection,
    className,
    ...otherProps
  }: HospitalContactFormRootProps,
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
      {organizationSelection ? (
        <div className="flex w-full flex-col items-center justify-center gap-4">
          {organizationSelection}
        </div>
      ) : null}
      {organizationNameField ? (
        <div className="flex w-full flex-col items-center justify-center gap-4">
          {organizationNameField}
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

export const HospitalContactForm = HospitalContactFormRoot;
