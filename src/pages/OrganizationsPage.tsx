"use client";

"use client";

import { Avatar } from "@/ui/components/Avatar";
import { Badge } from "@/ui/components/Badge";
import { Breadcrumbs } from "@/ui/components/Breadcrumbs";
import { Button } from "@/ui/components/Button";
import { IconButton } from "@/ui/components/IconButton";
import { Tabs } from "@/ui/components/Tabs";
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
              Organizations
            </span>
            <span className="text-body font-body text-subtext-color">
              Subheader explaining what this section is for, no more than a
              sentence.
            </span>
          </div>
          <Button variant="neutral-secondary" size="large" onClick={() => {}}>
            Secondary
          </Button>
          <Button size="large" onClick={() => {}}>
            Primary
          </Button>
        </div>
        
      </div>
     
    </div>
  );
};
