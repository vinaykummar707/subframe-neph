"use client";

"use client";

import React from "react";
import { Avatar } from "@/ui/components/Avatar";
import { Badge } from "@/ui/components/Badge";
import { Breadcrumbs } from "@/ui/components/Breadcrumbs";
import { Button } from "@/ui/components/Button";
import { IconButton } from "@/ui/components/IconButton";
import { Tabs } from "@/ui/components/Tabs";
import { SideBar } from "@/ui/layouts/SideBar";
import { FeatherChevronDown } from "@subframe/core";
import { FeatherChevronLeft } from "@subframe/core";
import { FeatherChevronRight } from "@subframe/core";

export const OrganizationsPage = () => {
    return (
   <div className="flex h-full w-full flex-col items-start gap-6 px-12 pt-6 pb-12 overflow-y-auto">
        <div className="flex w-full flex-col items-start gap-6">
          <Breadcrumbs>
            <Breadcrumbs.Item>Home</Breadcrumbs.Item>
            <Breadcrumbs.Divider />
            <Breadcrumbs.Item active={true}>Your Pages</Breadcrumbs.Item>
          </Breadcrumbs>
          <div className="flex w-full items-center gap-2">
            <div className="flex grow shrink-0 basis-0 flex-col items-start gap-1">
              <span className="w-full text-heading-2 font-heading-2 text-default-font">
                Page Header
              </span>
              <span className="text-body font-body text-subtext-color">
                Subheader explaining what this section is for, no more than a
                sentence.
              </span>
            </div>
            <Button
              variant="neutral-secondary"
              size="large"
              onClick={(event: React.MouseEvent<HTMLButtonElement>) => {}}
            >
              Secondary
            </Button>
            <Button
              size="large"
              onClick={(event: React.MouseEvent<HTMLButtonElement>) => {}}
            >
              Primary
            </Button>
          </div>
          <Tabs>
            <Tabs.Item active={true}>Dashboard</Tabs.Item>
            <Tabs.Item>Integrations</Tabs.Item>
            <Tabs.Item>Analytics</Tabs.Item>
          </Tabs>
        </div>
        <div className="flex w-full flex-col items-start gap-6 rounded-md border border-solid border-neutral-border bg-default-background px-6 py-6">
          <div className="flex w-full items-center justify-between">
            <Tabs className="h-auto w-auto flex-none">
              <Tabs.Item active={true}>All</Tabs.Item>
              <Tabs.Item>Scheduled</Tabs.Item>
              <Tabs.Item>Paid</Tabs.Item>
            </Tabs>
            <Button
              variant="neutral-secondary"
              iconRight={<FeatherChevronDown />}
              onClick={(event: React.MouseEvent<HTMLButtonElement>) => {}}
            >
              By due date
            </Button>
          </div>
          <div className="flex w-full flex-col items-start">
            <div className="flex w-full flex-wrap items-center gap-4 border-b border-solid border-neutral-border px-3 py-3">
              <div className="flex items-center">
                <Avatar square={true}>A</Avatar>
              </div>
              <div className="flex grow shrink-0 basis-0 flex-wrap items-center">
                <span className="grow shrink-0 basis-0 text-body-bold font-body-bold text-default-font">
                  Acme Hunting Supplies
                </span>
                <div className="flex flex-wrap items-center justify-end gap-4">
                  <Badge className="hidden" variant="success">
                    Paid
                  </Badge>
                  <div className="flex items-center gap-1">
                    <span className="text-caption font-caption text-subtext-color">
                      Due
                    </span>
                    <span className="text-caption font-caption text-subtext-color">
                      Feb 23, 2023
                    </span>
                  </div>
                  <span className="text-body-bold font-body-bold text-default-font">
                    $99.30
                  </span>
                </div>
              </div>
              <FeatherChevronRight className="text-heading-3 font-heading-3 text-neutral-400" />
            </div>
            <div className="flex w-full flex-wrap items-center gap-4 border-b border-solid border-neutral-border px-3 py-3">
              <div className="flex items-center">
                <Avatar variant="success" square={true}>
                  P
                </Avatar>
              </div>
              <div className="flex grow shrink-0 basis-0 flex-wrap items-center">
                <span className="grow shrink-0 basis-0 text-body-bold font-body-bold text-default-font">
                  Pluto Labs
                </span>
                <div className="flex flex-wrap items-center justify-end gap-4">
                  <Badge className="hidden" variant="success">
                    Paid
                  </Badge>
                  <div className="flex items-center gap-1">
                    <span className="text-caption font-caption text-subtext-color">
                      Due
                    </span>
                    <span className="text-caption font-caption text-subtext-color">
                      Feb 28, 2023
                    </span>
                  </div>
                  <span className="text-body-bold font-body-bold text-default-font">
                    $10.99
                  </span>
                </div>
              </div>
              <FeatherChevronRight className="text-heading-3 font-heading-3 text-neutral-400" />
            </div>
            <div className="flex w-full flex-wrap items-center gap-4 border-b border-solid border-neutral-border px-3 py-3">
              <div className="flex items-center">
                <Avatar variant="neutral" square={true}>
                  T
                </Avatar>
              </div>
              <div className="flex grow shrink-0 basis-0 flex-wrap items-center">
                <span className="grow shrink-0 basis-0 text-body-bold font-body-bold text-default-font">
                  Truewind
                </span>
                <div className="flex flex-wrap items-center justify-end gap-4">
                  <Badge className="hidden" variant="success">
                    Paid
                  </Badge>
                  <div className="flex items-center gap-1">
                    <span className="text-caption font-caption text-subtext-color">
                      Due
                    </span>
                    <span className="text-caption font-caption text-subtext-color">
                      March 4, 2023
                    </span>
                  </div>
                  <span className="text-body-bold font-body-bold text-default-font">
                    $17.99
                  </span>
                </div>
              </div>
              <FeatherChevronRight className="text-heading-3 font-heading-3 text-neutral-400" />
            </div>
            <div className="flex w-full flex-wrap items-center gap-4 border-b border-solid border-neutral-border px-3 py-3">
              <div className="flex items-center">
                <Avatar variant="error" square={true}>
                  E
                </Avatar>
              </div>
              <div className="flex grow shrink-0 basis-0 flex-wrap items-center">
                <span className="grow shrink-0 basis-0 text-body-bold font-body-bold text-default-font">
                  Extend
                </span>
                <div className="flex flex-wrap items-center justify-end gap-4">
                  <Badge className="hidden" variant="success">
                    Paid
                  </Badge>
                  <div className="flex items-center gap-1">
                    <span className="text-caption font-caption text-subtext-color">
                      Due
                    </span>
                    <span className="text-caption font-caption text-subtext-color">
                      April 1, 2023
                    </span>
                  </div>
                  <span className="text-body-bold font-body-bold text-default-font">
                    $79.40
                  </span>
                </div>
              </div>
              <FeatherChevronRight className="text-heading-3 font-heading-3 text-neutral-400" />
            </div>
            <div className="flex w-full flex-wrap items-center gap-4 border-b border-solid border-neutral-border px-3 py-3">
              <div className="flex items-center">
                <Avatar variant="success" square={true}>
                  P
                </Avatar>
              </div>
              <div className="flex grow shrink-0 basis-0 flex-wrap items-center">
                <span className="grow shrink-0 basis-0 text-body-bold font-body-bold text-default-font">
                  Pluto Labs
                </span>
                <div className="flex flex-wrap items-center justify-end gap-4">
                  <Badge variant="success">Paid</Badge>
                  <div className="hidden items-center gap-1">
                    <span className="text-caption font-caption text-subtext-color">
                      Due
                    </span>
                    <span className="text-caption font-caption text-subtext-color">
                      Feb 28, 2023
                    </span>
                  </div>
                  <span className="text-body-bold font-body-bold text-default-font">
                    $10.99
                  </span>
                </div>
              </div>
              <FeatherChevronRight className="text-heading-3 font-heading-3 text-neutral-400" />
            </div>
            <div className="flex w-full flex-wrap items-center gap-4 border-b border-solid border-neutral-border px-3 py-3">
              <div className="flex items-center">
                <Avatar variant="error" square={true}>
                  E
                </Avatar>
              </div>
              <div className="flex grow shrink-0 basis-0 flex-wrap items-center">
                <span className="grow shrink-0 basis-0 text-body-bold font-body-bold text-default-font">
                  Extend
                </span>
                <div className="flex flex-wrap items-center justify-end gap-4">
                  <Badge variant="success">Paid</Badge>
                  <div className="hidden items-center gap-1">
                    <span className="text-caption font-caption text-subtext-color">
                      Due
                    </span>
                    <span className="text-caption font-caption text-subtext-color">
                      Feb 23, 2023
                    </span>
                  </div>
                  <span className="text-body-bold font-body-bold text-default-font">
                    $99.30
                  </span>
                </div>
              </div>
              <FeatherChevronRight className="text-heading-3 font-heading-3 text-neutral-400" />
            </div>
            <div className="flex w-full flex-wrap items-center gap-4 border-b border-solid border-neutral-border px-3 py-3">
              <div className="flex items-center">
                <Avatar variant="warning" square={true}>
                  L
                </Avatar>
              </div>
              <div className="flex grow shrink-0 basis-0 flex-wrap items-center">
                <span className="grow shrink-0 basis-0 text-body-bold font-body-bold text-default-font">
                  Lightski
                </span>
                <div className="flex flex-wrap items-center justify-end gap-4">
                  <Badge variant="success">Paid</Badge>
                  <div className="hidden items-center gap-1">
                    <span className="text-caption font-caption text-subtext-color">
                      Due
                    </span>
                    <span className="text-caption font-caption text-subtext-color">
                      Feb 23, 2023
                    </span>
                  </div>
                  <span className="text-body-bold font-body-bold text-default-font">
                    $34.20
                  </span>
                </div>
              </div>
              <FeatherChevronRight className="text-heading-3 font-heading-3 text-neutral-400" />
            </div>
          </div>
          <div className="flex w-full items-center justify-center gap-2">
            <IconButton
              icon={<FeatherChevronLeft />}
              onClick={(event: React.MouseEvent<HTMLButtonElement>) => {}}
            />
            <span className="text-body font-body text-subtext-color">
              1 of 3
            </span>
            <IconButton
              icon={<FeatherChevronRight />}
              onClick={(event: React.MouseEvent<HTMLButtonElement>) => {}}
            />
          </div>
        </div>
      </div>
    )  
};