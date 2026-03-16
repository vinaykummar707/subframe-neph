"use client";
/*
 * Documentation:
 * AddOrganizationForm — https://app.subframe.com/4b0e9e53aaff/library?component=AddOrganizationForm_99b26d06-ba5e-4a77-bd69-16fa1b3a5048
 */

import React from "react";
import * as SubframeUtils from "../utils";

interface AddOrganizationFormRootProps
  extends React.HTMLAttributes<HTMLDivElement> {
  organizationNameField?: React.ReactNode;
  emailField?: React.ReactNode;
  className?: string;
}

const AddOrganizationFormRoot = React.forwardRef<
  HTMLDivElement,
  AddOrganizationFormRootProps
>(function AddOrganizationFormRoot(
  {
    organizationNameField,
    emailField,
    className,
    ...otherProps
  }: AddOrganizationFormRootProps,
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
      {emailField ? (
        <div className="flex w-full flex-col items-center justify-center gap-4">
          {emailField}
        </div>
      ) : null}
    </div>
  );
});

export const AddOrganizationForm = AddOrganizationFormRoot;
