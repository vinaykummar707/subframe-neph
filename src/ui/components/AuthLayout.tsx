"use client";
/*
 * Documentation:
 * AuthLayout — https://app.subframe.com/4b0e9e53aaff/library?component=AuthLayout_5deef9c0-ef8c-4546-aa46-823dfa034430
 * HeroSection — https://app.subframe.com/4b0e9e53aaff/library?component=HeroSection_74a132e8-a534-4363-8d8a-08f5531bc3a0
 */

import React from "react";
import * as SubframeUtils from "../utils";
import { HeroSection } from "./HeroSection";

interface AuthLayoutRootProps extends React.HTMLAttributes<HTMLDivElement> {
  form?: React.ReactNode;
  className?: string;
}

const AuthLayoutRoot = React.forwardRef<HTMLDivElement, AuthLayoutRootProps>(
  function AuthLayoutRoot(
    { form, className, ...otherProps }: AuthLayoutRootProps,
    ref
  ) {
    return (
      <div
        className={SubframeUtils.twClassNames(
          "flex flex-wrap items-start bg-default-background h-screen w-screen",
          className
        )}
        ref={ref}
        {...otherProps}
      >
        <div className="flex grow shrink-0 basis-0 flex-col items-center justify-center gap-12 self-stretch bg-neutral-900 px-12 py-12">
          <HeroSection
            logo="https://res.cloudinary.com/subframe/image/upload/v1711417507/shared/y2rsnhq3mex4auk54aye.png"
            heading="A better product is waiting "
            subheading="Save effort, time, and money by joining hundreds of leading brands."
            brandLogos={
              <>
                <img
                  className="w-6 flex-none grayscale"
                  src="https://res.cloudinary.com/subframe/image/upload/v1711417531/shared/fwzpu385itsjirvkop07.png"
                />
                <img
                  className="w-6 flex-none grayscale"
                  src="https://res.cloudinary.com/subframe/image/upload/v1711417549/shared/jtjkdxvy1mm2ozvaymwv.png"
                />
                <img
                  className="w-6 flex-none grayscale"
                  src="https://res.cloudinary.com/subframe/image/upload/v1711417529/shared/ixjzepxndhkdpah53gix.png"
                />
                <img
                  className="w-6 flex-none grayscale"
                  src="https://res.cloudinary.com/subframe/image/upload/v1711417554/shared/wbkksiezhpupflka2y4z.png"
                />
              </>
            }
          />
        </div>
        <div className="flex w-144 flex-none flex-col items-center justify-center gap-6 self-stretch border-l border-solid border-neutral-border">
          {form ? (
            <div className="flex flex-col items-center justify-center gap-6">
              {form}
            </div>
          ) : null}
        </div>
      </div>
    );
  }
);

export const AuthLayout = AuthLayoutRoot;
