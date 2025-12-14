import type { SidebarContentProps } from "../sidebar/sidebar-content";
import SidebarPage from "../sidebar/sidebar-page";
import TabsContent, { TabsContentProps } from "./tabs-content";

export default function TabsSidebar({ tabs, ...props }: SidebarContentProps & TabsContentProps) {
  return <SidebarPage {...props}>
    <TabsContent tabs={tabs} />
  </SidebarPage>;
}