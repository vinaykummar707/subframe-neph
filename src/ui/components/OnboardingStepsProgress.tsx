"use client";
/*
 * Documentation:
 * OnboardingStepsProgress — https://app.subframe.com/4b0e9e53aaff/library?component=OnboardingStepsProgress_2dac83ef-596a-477d-bf52-0915075835da
 */

import React from "react";
import * as SubframeUtils from "../utils";

interface OnboardingStepsProgressRootProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title?: React.ReactNode;
  steps?: React.ReactNode;
  className?: string;
}

const OnboardingStepsProgressRoot = React.forwardRef<
  HTMLDivElement,
  OnboardingStepsProgressRootProps
>(function OnboardingStepsProgressRoot(
  { title, steps, className, ...otherProps }: OnboardingStepsProgressRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "flex h-full flex-col items-start justify-center gap-4 px-12 py-12",
        className
      )}
      ref={ref}
      {...otherProps}
    >
      {title ? (
        <span className="text-heading-3 font-heading-3 text-subtext-color">
          {title}
        </span>
      ) : null}
      {steps ? (
        <div className="flex w-full flex-col items-start justify-center gap-3">
          {steps}
        </div>
      ) : null}
    </div>
  );
});

export const OnboardingStepsProgress = OnboardingStepsProgressRoot;
