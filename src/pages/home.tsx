
import TabsSidebar from "@/components/heroui/tabs/tabs-sidebar";
import OneTab from "@/containers/home/one";
import TwoTab from "@/containers/home/two";
import ThreeTab from "@/containers/home/three";
import FourTab from "@/containers/home/four";
import FiveTab from "@/containers/home/five";

export const homeTabs = [
  { href: "/", title: "One", Component: OneTab },
  { href: "/two", title: "Two", Component: TwoTab },
  { href: "/three", title: "Three", Component: ThreeTab },
  { href: "/four", title: "Four", Component: FourTab },
  { href: "/five", title: "Five", Component: FiveTab },
];

export default function HomePage() {
  return (
    <TabsSidebar tabs={ homeTabs } title="Home" subtitle="Lorem Ipsum is simply dummy text of the printing and typesetting industry." />
  );
}
