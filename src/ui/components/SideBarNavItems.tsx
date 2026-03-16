"use client";
/*
 * Documentation:
 * SidebarNavItem — https://app.subframe.com/4b0e9e53aaff/library?component=SidebarNavItem_6f8956ad-13d6-4283-9d24-12f7b4b3451f
 * SideBarNavItems — https://app.subframe.com/4b0e9e53aaff/library?component=SideBarNavItems_d27a8bea-2705-41a5-a4e8-dd41fda29e6f
 */

import React from "react";
import { FeatherAppWindowMac } from "@subframe/core";
import { FeatherClock8 } from "@subframe/core";
import { FeatherCreditCard } from "@subframe/core";
import { FeatherFileText } from "@subframe/core";
import { FeatherLibrary } from "@subframe/core";
import { FeatherRadio } from "@subframe/core";
import { FeatherSearch } from "@subframe/core";
import { FeatherStethoscope } from "@subframe/core";
import { FeatherUsers } from "@subframe/core";
import * as SubframeUtils from "../utils";
import { SidebarNavItem } from "./SidebarNavItem";

interface SideBarNavItemsRootProps
  extends React.HTMLAttributes<HTMLDivElement> {
  isCollapsed?: boolean;
  className?: string;
}

const SideBarNavItemsRoot = React.forwardRef<
  HTMLDivElement,
  SideBarNavItemsRootProps
>(function SideBarNavItemsRoot(
  { isCollapsed = false, className, ...otherProps }: SideBarNavItemsRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "group/d27a8bea flex h-full w-full flex-col items-start gap-1",
        { "items-center justify-start": isCollapsed },
        className
      )}
      ref={ref}
      {...otherProps}
    >
      <SidebarNavItem
        label="Organizations"
        variant={isCollapsed ? "icononly" : undefined}
      />
      <SidebarNavItem
        icon={<FeatherStethoscope />}
        label="Clinics"
        variant={isCollapsed ? "icononly-inactive" : "inactive"}
      />
      <SidebarNavItem
        icon={<FeatherRadio />}
        label="Live "
        variant={isCollapsed ? "icononly-inactive" : "inactive"}
      />
      <SidebarNavItem
        icon={<FeatherSearch />}
        label="Search"
        variant={isCollapsed ? "icononly-inactive" : "inactive"}
      />
      <SidebarNavItem
        icon={<FeatherClock8 />}
        label="Schedules"
        variant={isCollapsed ? "icononly-inactive" : "inactive"}
      />
      <SidebarNavItem
        icon={<FeatherLibrary />}
        label="Sessions"
        variant={isCollapsed ? "icononly-inactive" : "inactive"}
      />
      <SidebarNavItem
        icon={<FeatherFileText />}
        label="Documents"
        variant={isCollapsed ? "icononly-inactive" : "inactive"}
      />
      <SidebarNavItem
        icon={<FeatherAppWindowMac />}
        label="Machines"
        variant={isCollapsed ? "icononly-inactive" : "inactive"}
      />
      <SidebarNavItem
        icon={<FeatherUsers />}
        label="Users"
        variant={isCollapsed ? "icononly-inactive" : "inactive"}
      />
      <SidebarNavItem
        icon={<FeatherCreditCard />}
        label="Billing"
        variant={isCollapsed ? "icononly-inactive" : "inactive"}
      />
    </div>
  );
});

export const SideBarNavItems = SideBarNavItemsRoot;
