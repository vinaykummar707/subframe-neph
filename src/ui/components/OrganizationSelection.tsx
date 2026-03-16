"use client";
/*
 * Documentation:
 * OrganizationSelection — https://app.subframe.com/4b0e9e53aaff/library?component=OrganizationSelection_9744f3dc-864d-47af-aa65-6391190db45c
 */

import React from "react";
import * as SubframeUtils from "../utils";

interface OrganizationSelectionRootProps
  extends React.HTMLAttributes<HTMLDivElement> {
  selectField?: React.ReactNode;
  className?: string;
}

const OrganizationSelectionRoot = React.forwardRef<
  HTMLDivElement,
  OrganizationSelectionRootProps
>(function OrganizationSelectionRoot(
  { selectField, className, ...otherProps }: OrganizationSelectionRootProps,
  ref
) {
  return selectField ? (
    <div
      className={SubframeUtils.twClassNames(
        "flex w-full flex-col items-start gap-2",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      {selectField}
    </div>
  ) : null;
});

export const OrganizationSelection = OrganizationSelectionRoot;
