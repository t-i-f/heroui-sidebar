
import TabsSidebar from "@/components/heroui/tabs/tabs-sidebar";
import SixTab from "@/containers/example/six";
import SevenTab from "@/containers/example/seven";
import EightTab from "@/containers/example/eight";
import NineTab from "@/containers/example/nine";
import TenTab from "@/containers/example/ten";

export const exampleTabs = [
  { href: "/example", title: "Six", Component: SixTab },
  { href: "/example/seven", title: "Seven", Component: SevenTab },
  { href: "/example/eight", title: "Eight", Component: EightTab },
  { href: "/example/nine", title: "Nine", Component: NineTab },
  { href: "/example/ten", title: "Ten", Component: TenTab },
];

export default function ExamplePage() {
  return (
    <TabsSidebar tabs={ exampleTabs } title="Example" subtitle="There is no one who loves pain itself, who seeks after it and wants to have it, simply because it is pain." />
  );
}
