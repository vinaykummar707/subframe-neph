"use client";
/*
 * Documentation:
 * Icon with background — https://app.subframe.com/4b0e9e53aaff/library?component=Icon+with+background_c5d68c0e-4c0c-4cff-8d8c-6ff334859b3a
 * Loader — https://app.subframe.com/4b0e9e53aaff/library?component=Loader_f2e570c8-e463-45c2-aae9-a960146bc5d5
 * OnboardingStepsStateItem — https://app.subframe.com/4b0e9e53aaff/library?component=OnboardingStepsStateItem_179bdf94-f7d1-483c-8ed2-653224d81043
 */

import React from "react";
import { FeatherCheck } from "@subframe/core";
import { FeatherX } from "@subframe/core";
import * as SubframeUtils from "../utils";
import { IconWithBackground } from "./IconWithBackground";
import { Loader } from "./Loader";

interface OnboardingStepsStateItemRootProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  isStepCompleted?: boolean;
  isLoading?: boolean;
  isCurrent?: boolean;
  className?: string;
}

const OnboardingStepsStateItemRoot = React.forwardRef<
  HTMLDivElement,
  OnboardingStepsStateItemRootProps
>(function OnboardingStepsStateItemRoot(
  {
    title,
    isStepCompleted = false,
    isLoading = false,
    isCurrent = false,
    className,
    ...otherProps
  }: OnboardingStepsStateItemRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "group/179bdf94 flex w-full items-center gap-2",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      <IconWithBackground
        className={SubframeUtils.twClassNames({ hidden: isLoading })}
        variant={
          isCurrent ? "warning-2" : isStepCompleted ? "success-2" : "neutral"
        }
        icon={
          isCurrent ? null : isStepCompleted ? <FeatherCheck /> : <FeatherX />
        }
        square={false}
      />
      <Loader
        className={SubframeUtils.twClassNames("hidden", { flex: isLoading })}
        size="medium"
        variant={isLoading ? "neutral" : undefined}
      />
      {title ? (
        <span
          className={SubframeUtils.twClassNames(
            "text-heading-3 font-heading-3 text-neutral-300",
            {
              "text-subtext-color": isCurrent,
              "text-brand-600": isStepCompleted,
            }
          )}
        >
          {title}
        </span>
      ) : null}
    </div>
  );
});

export const OnboardingStepsStateItem = OnboardingStepsStateItemRoot;
