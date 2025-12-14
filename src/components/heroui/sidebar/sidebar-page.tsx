import { Outlet } from "react-router-dom";
import SidebarContent, { SidebarContentProps } from "./sidebar-content";
import SidebarWrapper from "./sidebar-wrapper";

export default function SidebarPage({ children, ...props }: SidebarContentProps) {
  return <SidebarWrapper>
    <SidebarContent {...props}>
      {children}
      <Outlet />
    </SidebarContent>
  </SidebarWrapper>;
}