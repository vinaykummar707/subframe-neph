"use client";
/*
 * Documentation:
 * Avatar — https://app.subframe.com/4b0e9e53aaff/library?component=Avatar_bec25ae6-5010-4485-b46b-cf79e3943ab2
 * Breadcrumbs — https://app.subframe.com/4b0e9e53aaff/library?component=Breadcrumbs_8898334b-a66f-4ee8-8bd1-afcfa8e37cc0
 * Icon Button — https://app.subframe.com/4b0e9e53aaff/library?component=Icon+Button_af9405b1-8c54-4e01-9786-5aad308224f6
 * RootPageLayout — https://app.subframe.com/4b0e9e53aaff/library?component=RootPageLayout_c156e17f-d052-4e8f-bec2-170bc6627c9c
 */

import React from "react";
import { FeatherPanelLeft } from "@subframe/core";
import { FeatherUser } from "@subframe/core";
import { FeatherZap } from "@subframe/core";
import { Avatar } from "../components/Avatar";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { IconButton } from "../components/IconButton";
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
      <div className="flex w-64 flex-none flex-col items-start justify-center gap-6 self-stretch px-6 py-6">
        <Avatar image="https://cdn.brandfetch.io/idAnDTFapY/theme/dark/symbol.svg?c=1bxid64Mup7aczewSAYMX&t=1751372923512">
          A
        </Avatar>
        <div className="flex w-full grow shrink-0 basis-0 flex-col items-start gap-1">
          <div className="flex h-11 w-full flex-none items-center gap-2 rounded-md bg-default-background pl-4 pr-2 py-2">
            <FeatherZap className="text-heading-3 font-heading-3 text-default-font" />
            <span className="text-body-bold font-body-bold text-default-font">
              Organizations
            </span>
          </div>
        </div>
      </div>
      <div className="flex grow shrink-0 basis-0 flex-col items-start self-stretch">
        <div className="flex h-16 w-full flex-none items-center justify-between px-6 py-6">
          <div className="flex items-center justify-end gap-4">
            <IconButton
              className="h-9 w-9 flex-none"
              variant="white"
              icon={<FeatherPanelLeft />}
            />
            <Breadcrumbs>
              <Breadcrumbs.Item>Breadcrumb</Breadcrumbs.Item>
              <Breadcrumbs.Divider />
              <Breadcrumbs.Item active={true}>Breadcrumb</Breadcrumbs.Item>
            </Breadcrumbs>
          </div>
          <IconButton variant="white" icon={<FeatherUser />} />
        </div>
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
