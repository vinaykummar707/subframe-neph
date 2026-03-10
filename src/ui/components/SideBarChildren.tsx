"use client";
/*
 * Documentation:
 * Avatar — https://app.subframe.com/4b0e9e53aaff/library?component=Avatar_bec25ae6-5010-4485-b46b-cf79e3943ab2
 * Button — https://app.subframe.com/4b0e9e53aaff/library?component=Button_3b777358-b86b-40af-9327-891efc6826fe
 * Icon Button — https://app.subframe.com/4b0e9e53aaff/library?component=Icon+Button_af9405b1-8c54-4e01-9786-5aad308224f6
 * SideBarChildren — https://app.subframe.com/4b0e9e53aaff/library?component=SideBarChildren_ef7c6d72-5977-4846-9ad7-b06e6e121db2
 * SideBarNavItems — https://app.subframe.com/4b0e9e53aaff/library?component=SideBarNavItems_d27a8bea-2705-41a5-a4e8-dd41fda29e6f
 */

import React from "react";
import { FeatherGem } from "@subframe/core";
import { FeatherPlus } from "@subframe/core";
import * as SubframeUtils from "../utils";
import { Avatar } from "./Avatar";
import { Button } from "./Button";
import { IconButton } from "./IconButton";
import { SideBarNavItems } from "./SideBarNavItems";

interface SideBarChildrenRootProps
  extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "full-width" | "collapsed";
  className?: string;
}

const SideBarChildrenRoot = React.forwardRef<
  HTMLDivElement,
  SideBarChildrenRootProps
>(function SideBarChildrenRoot(
  {
    variant = "full-width",
    className,
    ...otherProps
  }: SideBarChildrenRootProps,
  ref
) {
  return (
    <div
      className={SubframeUtils.twClassNames(
        "group/ef7c6d72 flex h-full w-60 flex-col items-start justify-between border-r border-solid border-neutral-border px-5 py-6",
        {
          "h-full w-auto items-center justify-between": variant === "collapsed",
        },
        className
      )}
      ref={ref}
      {...otherProps}
    >
      <Avatar
        variant="brand"
        size={variant === "collapsed" ? "medium-2" : "large"}
        image="https://res.cloudinary.com/subframe/image/upload/v1723780741/uploads/302/iocrneldnziecxz0a86f.png"
        square={false}
      >
        A
      </Avatar>
      <SideBarNavItems
        className={SubframeUtils.twClassNames("h-auto w-full flex-none", {
          "h-auto w-auto flex-none": variant === "collapsed",
        })}
        isCollapsed={variant === "collapsed" ? true : undefined}
      />
      <div
        className={SubframeUtils.twClassNames(
          "hidden w-full flex-col items-center justify-center gap-1",
          { flex: variant === "collapsed" }
        )}
      >
        <IconButton
          className={SubframeUtils.twClassNames("hidden h-11 w-11 flex-none", {
            flex: variant === "collapsed",
          })}
          disabled={false}
          variant={
            variant === "collapsed" ? "destructive-primary" : "neutral-tertiary"
          }
          size="medium"
          icon={variant === "collapsed" ? <FeatherGem /> : <FeatherPlus />}
          loading={false}
        />
      </div>
      <Button
        className={SubframeUtils.twClassNames("h-11 w-full flex-none", {
          hidden: variant === "collapsed",
        })}
        disabled={false}
        variant="destructive-primary"
        size="medium"
        icon={<FeatherGem />}
        iconRight={null}
        loading={false}
      >
        Upgrade To Pro
      </Button>
    </div>
  );
});

export const SideBarChildren = SideBarChildrenRoot;
