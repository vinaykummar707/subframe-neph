"use client";
/*
 * Documentation:
 * Avatar — https://app.subframe.com/4b0e9e53aaff/library?component=Avatar_bec25ae6-5010-4485-b46b-cf79e3943ab2
 * Breadcrumbs — https://app.subframe.com/4b0e9e53aaff/library?component=Breadcrumbs_8898334b-a66f-4ee8-8bd1-afcfa8e37cc0
 * Icon Button — https://app.subframe.com/4b0e9e53aaff/library?component=Icon+Button_af9405b1-8c54-4e01-9786-5aad308224f6
 * LayoutHeader — https://app.subframe.com/4b0e9e53aaff/library?component=LayoutHeader_04919f28-f063-48ee-8ac5-5b4406d07ff3
 */

import React from "react";
import { FeatherChevronDown } from "@subframe/core";
import { FeatherMic } from "@subframe/core";
import { FeatherPanelLeft } from "@subframe/core";
import { FeatherSun } from "@subframe/core";
import * as SubframeUtils from "../utils";
import { Avatar } from "./Avatar";
import { Breadcrumbs } from "./Breadcrumbs";
import { IconButton } from "./IconButton";

interface LayoutHeaderRootProps extends React.HTMLAttributes<HTMLDivElement> {
  showLeftSection?: boolean;
  showBreadcrumbs?: boolean;
  showRightIcons?: boolean;
  showAvatar?: boolean;
  avatarImage?: string;
  breadcrumbText1?: React.ReactNode;
  breadcrumbText2?: React.ReactNode;
  className?: string;
}

const LayoutHeaderRoot = React.forwardRef<
  HTMLDivElement,
  LayoutHeaderRootProps
>(function LayoutHeaderRoot(
  {
    showLeftSection = false,
    showBreadcrumbs = false,
    showRightIcons = false,
    showAvatar = false,
    avatarImage,
    breadcrumbText1,
    breadcrumbText2,
    className,
    ...otherProps
  }: LayoutHeaderRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "flex w-full items-start justify-between",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      <div className="flex grow shrink-0 basis-0 items-center justify-between px-4 py-4">
        <div className="flex items-center justify-center gap-4">
          <IconButton
            variant="neutral-secondary"
            size="large"
            icon={<FeatherPanelLeft />}
          />
          <Breadcrumbs className="inline-flex">
            <Breadcrumbs.Item>{breadcrumbText1}</Breadcrumbs.Item>
            <Breadcrumbs.Divider />
            <Breadcrumbs.Item active={true}>{breadcrumbText2}</Breadcrumbs.Item>
          </Breadcrumbs>
        </div>
        <div className="flex items-center gap-1">
          <IconButton
            className="inline-flex"
            disabled={false}
            variant="neutral-secondary"
            size="large"
            icon={<FeatherSun />}
            loading={false}
          />
          <IconButton
            className="inline-flex"
            disabled={false}
            variant="neutral-secondary"
            size="large"
            icon={<FeatherChevronDown />}
            loading={false}
          />
          <IconButton
            className="inline-flex"
            disabled={false}
            variant="neutral-secondary"
            size="large"
            icon={<FeatherMic />}
            loading={false}
          />
          <Avatar
            className="inline-flex"
            variant="brand"
            size="medium"
            image={avatarImage}
            square={false}
          >
            A
          </Avatar>
        </div>
      </div>
    </div>
  );
});

export const LayoutHeader = LayoutHeaderRoot;
