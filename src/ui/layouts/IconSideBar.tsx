"use client";
/*
 * Documentation:
 * Avatar — https://app.subframe.com/4b0e9e53aaff/library?component=Avatar_bec25ae6-5010-4485-b46b-cf79e3943ab2
 * IconSideBar — https://app.subframe.com/4b0e9e53aaff/library?component=IconSideBar_c156e17f-d052-4e8f-bec2-170bc6627c9c
 * Select — https://app.subframe.com/4b0e9e53aaff/library?component=Select_bb88f90b-8c43-4b73-9c2f-3558ce7838f3
 */

import React from "react";
import { FeatherBuilding } from "@subframe/core";
import { FeatherCalendar } from "@subframe/core";
import { FeatherSearch } from "@subframe/core";
import { FeatherZap } from "@subframe/core";
import { Avatar } from "../components/Avatar";
import { Select } from "../components/Select";
import * as SubframeUtils from "../utils";

interface IconSideBarRootProps extends React.HTMLAttributes<HTMLDivElement> {
  childrenNonEditable?: React.ReactNode;
  className?: string;
}

const IconSideBarRoot = React.forwardRef<HTMLDivElement, IconSideBarRootProps>(
  function IconSideBarRoot(
    { childrenNonEditable, className, ...otherProps }: IconSideBarRootProps,
    ref
  ) {
    return (
      <div
        className={SubframeUtils.twClassNames(
          "flex h-screen w-full items-start",
          className
        )}
        ref={ref}
        {...otherProps}
      >
        <div className="flex w-64 flex-none flex-col items-start justify-center gap-6 self-stretch bg-neutral-100 px-6 py-6">
          <Avatar image="https://cdn.brandfetch.io/idAnDTFapY/theme/dark/symbol.svg?c=1bxid64Mup7aczewSAYMX&t=1751372923512">
            A
          </Avatar>
          <Select
            className="h-auto w-full flex-none"
            label=""
            placeholder="Apollo Hospitals"
            helpText=""
          >
            <Select.Item value="Item 1">Item 1</Select.Item>
            <Select.Item value="Item 2">Item 2</Select.Item>
            <Select.Item value="Item 3">Item 3</Select.Item>
          </Select>
          <div className="flex w-full grow shrink-0 basis-0 flex-col items-start gap-1">
            <div className="flex h-11 w-full flex-none items-center gap-2 rounded-md bg-neutral-border pl-4 pr-2 py-2">
              <FeatherZap className="text-heading-3 font-heading-3 text-default-font" />
              <span className="text-body-bold font-body-bold text-default-font">
                Organizations
              </span>
            </div>
            <div className="flex h-11 w-full flex-none items-center gap-2 rounded-md pl-4 pr-2 py-2">
              <FeatherBuilding className="text-heading-3 font-heading-3 text-default-font" />
              <span className="text-body-bold font-body-bold text-default-font">
                Hospitals
              </span>
            </div>
            <div className="flex h-11 w-full flex-none items-center gap-2 rounded-md pl-4 pr-2 py-2">
              <FeatherSearch className="text-heading-3 font-heading-3 text-default-font" />
              <span className="text-body-bold font-body-bold text-default-font">
                Search
              </span>
            </div>
            <div className="flex h-11 w-full flex-none items-center gap-2 rounded-md pl-4 pr-2 py-2">
              <FeatherCalendar className="text-heading-3 font-heading-3 text-default-font" />
              <span className="text-body-bold font-body-bold text-default-font">
                Shifts
              </span>
            </div>
          </div>
          <div className="flex w-full flex-col items-start gap-2">
            <div className="flex w-full flex-col items-start rounded-md bg-default-background">
              <div className="flex w-full flex-col items-start gap-4 px-4 py-3">
                <div className="flex w-full items-start gap-4">
                  <Avatar image="https://res.cloudinary.com/subframe/image/upload/v1711417512/shared/btvntvzhdbhpulae3kzk.jpg">
                    A
                  </Avatar>
                  <div className="flex grow shrink-0 basis-0 flex-col items-start">
                    <span className="w-full text-body-bold font-body-bold text-default-font">
                      Alex Parker
                    </span>
                    <span className="text-caption font-caption text-subtext-color">
                      @alex-parker
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex grow shrink-0 basis-0 flex-col items-start self-stretch">
          <div className="flex h-16 w-full flex-none flex-col items-end justify-center gap-2 bg-neutral-100 px-6 py-6" />
          {childrenNonEditable ? (
            <div className="flex w-full grow shrink-0 basis-0 flex-col items-start gap-6 overflow-y-auto">
              {childrenNonEditable}
            </div>
          ) : null}
        </div>
      </div>
    );
  }
);

export const IconSideBar = IconSideBarRoot;
