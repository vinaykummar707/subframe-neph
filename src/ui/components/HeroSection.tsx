"use client";
/*
 * Documentation:
 * HeroSection — https://app.subframe.com/4b0e9e53aaff/library?component=HeroSection_74a132e8-a534-4363-8d8a-08f5531bc3a0
 */

import React from "react";
import * as SubframeUtils from "../utils";

interface HeroSectionRootProps extends React.HTMLAttributes<HTMLDivElement> {
  logo?: string;
  heading?: React.ReactNode;
  subheading?: React.ReactNode;
  brandLogos?: React.ReactNode;
  className?: string;
}

const HeroSectionRoot = React.forwardRef<HTMLDivElement, HeroSectionRootProps>(
  function HeroSectionRoot(
    {
      logo,
      heading,
      subheading,
      brandLogos,
      className,
      ...otherProps
    }: HeroSectionRootProps,
    ref
  ) {
    return (
      <div
        className={SubframeUtils.twClassNames(
          "flex w-full flex-col items-start justify-center gap-6",
          className
        )}
        ref={ref}
        {...otherProps}
      >
        {logo ? (
          <img className="h-8 flex-none object-cover invert" src={logo} />
        ) : null}
        <div className="flex flex-col items-start justify-center gap-12">
          <div className="flex flex-col items-start gap-2">
            {heading ? (
              <span className="text-heading-2 font-heading-2 text-white">
                {heading}
              </span>
            ) : null}
            {subheading ? (
              <span className="text-heading-3 font-heading-3 text-brand-200">
                {subheading}
              </span>
            ) : null}
          </div>
          <div className="flex flex-wrap items-center gap-8">
            {brandLogos ? (
              <div className="flex flex-wrap items-center gap-8">
                {brandLogos}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    );
  }
);

export const HeroSection = HeroSectionRoot;
