"use client";
/*
 * Documentation:
 * SideBarChildren — https://app.subframe.com/4b0e9e53aaff/library?component=SideBarChildren_ef7c6d72-5977-4846-9ad7-b06e6e121db2
 * SideBarCollapsed — https://app.subframe.com/4b0e9e53aaff/library?component=SideBarCollapsed_291f45ec-9edf-49d3-9bd0-5421695efec6
 */

import React from "react";
import { SideBarChildren } from "../components/SideBarChildren";
import * as SubframeUtils from "../utils";

interface SideBarCollapsedRootProps
  extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
}

const SideBarCollapsedRoot = React.forwardRef<
  HTMLDivElement,
  SideBarCollapsedRootProps
>(function SideBarCollapsedRoot(
  { children, className, ...otherProps }: SideBarCollapsedRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "flex h-screen w-full items-start bg-neutral-100",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      <SideBarChildren variant="collapsed" />
      <div className="flex grow shrink-0 basis-0 flex-col items-start self-stretch">
        {children ? (
          <div className="flex w-full grow shrink-0 basis-0 flex-col items-start gap-2 overflow-y-auto">
            {children}
          </div>
        ) : null}
      </div>
    </div>
  );
});

export const SideBarCollapsed = SideBarCollapsedRoot;
