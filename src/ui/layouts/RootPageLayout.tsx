"use client";
/*
 * Documentation:
 * Avatar — https://app.subframe.com/4b0e9e53aaff/library?component=Avatar_bec25ae6-5010-4485-b46b-cf79e3943ab2
 * RootPageLayout — https://app.subframe.com/4b0e9e53aaff/library?component=RootPageLayout_c156e17f-d052-4e8f-bec2-170bc6627c9c
 */

import React from "react";
import { FeatherZap } from "@subframe/core";
import { Avatar } from "../components/Avatar";
import * as SubframeUtils from "../utils";

interface RootPageLayoutRootProps extends React.HTMLAttributes<HTMLDivElement> {
  childrenNonEditable?: React.ReactNode;
  className?: string;
}

const RootPageLayoutRoot = React.forwardRef<
  HTMLDivElement,
  RootPageLayoutRootProps
>(function RootPageLayoutRoot(
  { childrenNonEditable, className, ...otherProps }: RootPageLayoutRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "flex h-screen w-full items-start bg-[#f5f5f0]",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      <div className="flex w-64 flex-none flex-col items-start justify-center gap-6 self-stretch bg-default-background px-6 py-6">
        <Avatar
          variant="brand"
          size="medium"
          image="https://res.cloudinary.com/subframe/image/upload/v1723780779/uploads/302/rpnpvey9vgpe15ktp8j6.png"
          square={false}
        >
          A
        </Avatar>
        <div className="flex w-full grow shrink-0 basis-0 flex-col items-start gap-1">
          <div className="flex h-11 w-full flex-none items-center gap-2 rounded-md border border-solid border-neutral-border bg-brand-100 pl-4 pr-2 py-2">
            <FeatherZap className="text-heading-3 font-heading-3 text-default-font" />
            <span className="text-body-bold font-body-bold text-default-font">
              Organizations
            </span>
          </div>
        </div>
      </div>
      <div className="flex grow shrink-0 basis-0 flex-col items-start self-stretch">
        {childrenNonEditable ? (
          <div className="flex w-full grow shrink-0 basis-0 flex-col items-start gap-6 overflow-y-auto bg-[#f5f5f0]">
            {childrenNonEditable}
          </div>
        ) : null}
      </div>
    </div>
  );
});

export const RootPageLayout = RootPageLayoutRoot;
