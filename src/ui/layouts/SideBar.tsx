"use client";
/*
 * Documentation:
 * SideBar — https://app.subframe.com/4b0e9e53aaff/library?component=SideBar_05f1adf0-5672-4d89-9796-d16849d5c441
 * SideBarChildren — https://app.subframe.com/4b0e9e53aaff/library?component=SideBarChildren_ef7c6d72-5977-4846-9ad7-b06e6e121db2
 */

import React from "react";
import { SideBarChildren } from "../components/SideBarChildren";
import * as SubframeUtils from "../utils";

interface SideBarRootProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
}

const SideBarRoot = React.forwardRef<HTMLDivElement, SideBarRootProps>(
  function SideBarRoot(
    { children, className, ...otherProps }: SideBarRootProps,
    ref
  ) {
    return (
      <div
        className={SubframeUtils.twClassNames(
          "flex h-screen items-start bg-neutral-100 w-screen overflow-hidden",
          className
        )}
        ref={ref}
        {...otherProps}
      >
        <SideBarChildren />
        <div className="flex grow shrink-0 basis-0 flex-col items-start gap-2 self-stretch">
          {children ? (
            <div className="flex w-full grow shrink-0 basis-0 flex-col items-start gap-2 overflow-y-auto">
              {children}
            </div>
          ) : null}
        </div>
      </div>
    );
  }
);

export const SideBar = SideBarRoot;
