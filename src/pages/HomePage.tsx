import { IconButton } from "@/ui";
import { RootPageLayout } from "@/ui/layouts/RootPageLayout";
import { SideBar } from "@/ui/layouts/SideBar";
import { SideBarCollapsed } from "@/ui/layouts/SideBarCollapsed";
import React from "react";
import { Outlet } from "react-router-dom";

export const HomePage = () => {
  const [isMobile, setIsMobile] = React.useState(true);

  React.useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  return (
    <>
      {isMobile ? (
        <SideBarCollapsed>
          <Outlet />
        </SideBarCollapsed>
      ) : (
        <SideBar>
          <Outlet />
        </SideBar>
      )}
    </>
  );
};
