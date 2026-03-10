"use client";
/*
 * Documentation:
 * Custom Layout — https://app.subframe.com/4b0e9e53aaff/library?component=Custom+Layout_92a987f5-7658-4711-b27e-eac68488aceb
 */

import React from "react";
import * as SubframeUtils from "../utils";

interface CustomLayoutRootProps extends React.HTMLAttributes<HTMLDivElement> {
  childrenNonEditable?: React.ReactNode;
  className?: string;
}

const CustomLayoutRoot = React.forwardRef<
  HTMLDivElement,
  CustomLayoutRootProps
>(function CustomLayoutRoot(
  { childrenNonEditable, className, ...otherProps }: CustomLayoutRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "flex h-screen w-full flex-col items-start justify-between",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      {childrenNonEditable ? (
        <nav className="flex w-full grow shrink-0 basis-0 flex-col items-start gap-6 overflow-y-auto">
          {childrenNonEditable}
        </nav>
      ) : null}
      <nav className="flex w-full grow shrink-0 basis-0 flex-col items-start gap-6" />
    </div>
  );
});

export const CustomLayout = CustomLayoutRoot;
