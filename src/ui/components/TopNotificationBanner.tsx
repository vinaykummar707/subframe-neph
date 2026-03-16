"use client";
/*
 * Documentation:
 * Icon Button — https://app.subframe.com/4b0e9e53aaff/library?component=Icon+Button_af9405b1-8c54-4e01-9786-5aad308224f6
 * TopNotificationBanner — https://app.subframe.com/4b0e9e53aaff/library?component=TopNotificationBanner_9c286a79-6208-42c5-a0b3-4d91179a21a7
 */

import React from "react";
import { FeatherArrowUpRight } from "@subframe/core";
import * as SubframeUtils from "../utils";
import { IconButton } from "./IconButton";

interface TopNotificationBannerRootProps
  extends React.HTMLAttributes<HTMLDivElement> {
  hideBanner?: boolean;
  className?: string;
}

const TopNotificationBannerRoot = React.forwardRef<
  HTMLDivElement,
  TopNotificationBannerRootProps
>(function TopNotificationBannerRoot(
  {
    hideBanner = false,
    className,
    ...otherProps
  }: TopNotificationBannerRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "group/9c286a79 flex w-full flex-col items-start gap-2",
        { "h-auto w-auto flex-col flex-nowrap gap-0": hideBanner },
        className
      )}
      ref={ref}
      {...otherProps}
    >
      <div
        className={SubframeUtils.twClassNames(
          "flex h-12 w-full flex-none items-center justify-center gap-4 bg-brand-primary px-2 py-2",
          { hidden: hideBanner }
        )}
      >
        <span className="text-caption-bold font-caption-bold text-white">
          App&#39;s Privacy policy has been updated to 2026 alignments. Take a
          look
        </span>
        <IconButton variant="inverse" icon={<FeatherArrowUpRight />} />
      </div>
    </div>
  );
});

export const TopNotificationBanner = TopNotificationBannerRoot;
