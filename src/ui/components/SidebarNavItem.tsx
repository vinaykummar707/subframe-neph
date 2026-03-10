"use client";
/*
 * Documentation:
 * SidebarNavItem — https://app.subframe.com/4b0e9e53aaff/library?component=SidebarNavItem_6f8956ad-13d6-4283-9d24-12f7b4b3451f
 */

import React from "react";
import { FeatherGrip } from "@subframe/core";
import * as SubframeCore from "@subframe/core";
import * as SubframeUtils from "../utils";

interface SidebarNavItemRootProps extends React.HTMLAttributes<HTMLDivElement> {
  icon?: React.ReactNode;
  label?: React.ReactNode;
  variant?: "active" | "inactive" | "icononly" | "icononly-inactive";
  className?: string;
}

const SidebarNavItemRoot = React.forwardRef<
  HTMLDivElement,
  SidebarNavItemRootProps
>(function SidebarNavItemRoot(
  {
    icon = <FeatherGrip />,
    label,
    variant = "active",
    className,
    ...otherProps
  }: SidebarNavItemRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "group/6f8956ad flex h-10 w-full items-center gap-2 rounded-md bg-brand-600 px-4 py-4",
        {
          "h-10 w-10 items-center justify-center bg-transparent hover:bg-neutral-50":
            variant === "icononly-inactive",
          "h-10 w-10 items-center justify-center": variant === "icononly",
          "bg-transparent hover:bg-neutral-50": variant === "inactive",
        },
        className
      )}
      ref={ref}
      {...otherProps}
    >
      {icon ? (
        <SubframeCore.IconWrapper
          className={SubframeUtils.twClassNames(
            "text-heading-3 font-heading-3 text-default-background",
            {
              "text-default-font":
                variant === "icononly-inactive" || variant === "inactive",
              "text-heading-3 font-heading-3": variant === "icononly",
            }
          )}
        >
          {icon}
        </SubframeCore.IconWrapper>
      ) : null}
      {label ? (
        <span
          className={SubframeUtils.twClassNames(
            "text-body-bold font-body-bold text-default-background",
            {
              "hidden text-default-font": variant === "icononly-inactive",
              hidden: variant === "icononly",
              "text-body font-body text-default-font": variant === "inactive",
            }
          )}
        >
          {label}
        </span>
      ) : null}
    </div>
  );
});

export const SidebarNavItem = SidebarNavItemRoot;
