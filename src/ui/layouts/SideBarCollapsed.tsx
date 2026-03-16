"use client";
/*
 * Documentation:
 * LayoutHeader — https://app.subframe.com/4b0e9e53aaff/library?component=LayoutHeader_04919f28-f063-48ee-8ac5-5b4406d07ff3
 * SideBarChildren — https://app.subframe.com/4b0e9e53aaff/library?component=SideBarChildren_ef7c6d72-5977-4846-9ad7-b06e6e121db2
 * SideBarCollapsed — https://app.subframe.com/4b0e9e53aaff/library?component=SideBarCollapsed_291f45ec-9edf-49d3-9bd0-5421695efec6
 * TopNotificationBanner — https://app.subframe.com/4b0e9e53aaff/library?component=TopNotificationBanner_9c286a79-6208-42c5-a0b3-4d91179a21a7
 */

import React from "react";
import { LayoutHeader } from "../components/LayoutHeader";
import { SideBarChildren } from "../components/SideBarChildren";
import { TopNotificationBanner } from "../components/TopNotificationBanner";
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
        "flex h-screen flex-col items-start w-screen overflow-hidden",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      <TopNotificationBanner hideBanner={true} />
      <div className="flex w-full grow shrink-0 basis-0 items-start bg-neutral-100 h-full overflow-hidden">
        <SideBarChildren variant="collapsed" />
        <div className="flex grow shrink-0 basis-0 flex-col items-start self-stretch">
          <LayoutHeader
            avatarImage="https://res.cloudinary.com/subframe/image/upload/v1711417532/shared/ofdixj8whhbrmgahq506.png"
            breadcrumbText1="Breadcrumb"
            breadcrumbText2="Breadcrumb"
          />
          <div className="flex w-full grow shrink-0 basis-0 flex-col items-start">
            {children ? (
              <div className="flex w-full grow shrink-0 basis-0 flex-col items-start gap-2 overflow-y-auto">
                {children}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
});

export const SideBarCollapsed = SideBarCollapsedRoot;
