import j from "./config.json"
import fs from "fs";
import path from "path";
import hb from "handlebars";

import helpers from 'handlebars-helpers';

helpers({
  handlebars: hb
});

fs.mkdirSync('output', { recursive: true });

const route = hb.compile(`
import { SidebarItem } from "@/components/heroui/sidebar/types";

export const sidebarItems: SidebarItem[] = [
{{#each routes}}
  {
    key: "{{key}}",
    href: "{{href}}",
    icon: "{{icon}}",
    title: "{{title}}",
  },
{{/each}}
];
`);

export function createSidebar() {
  const data = route(j);
  const f = `items.ts`
  console.log(f)
  fs.writeFileSync(path.join("output", f), data, { encoding: "utf-8" });
}

createSidebar();