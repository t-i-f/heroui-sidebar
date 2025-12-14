import j from "./config.json"
import hb from "handlebars";
import fs from "fs";
import path from "path";

import helpers from 'handlebars-helpers';

helpers({
  handlebars: hb
});

fs.mkdirSync('output', { recursive: true });

const tab = hb.compile(`
import TabsSidebar from "@/components/heroui/tabs/tabs-sidebar";
{{#each tabs}}
import {{capitalize key}}Tab from "@/containers/{{@root.key}}/{{key}}";
{{/each}}

export const {{key}}Tabs = [
{{#each tabs}}
  { href: "{{#eq @root.key "home"}}{{href}}{{else}}/{{@root.key}}{{href}}{{/eq}}", title: "{{title}}", Component: {{capitalize key}}Tab },
{{/each}}
];

export default function {{capitalize key}}Page() {
  return (
    <TabsSidebar tabs={ {{key}}Tabs } title="{{title}}" subtitle="{{subtitle}}" />
  );
}
`);

export function createPages() {
  for (const i of j['routes']) {
    const data = tab(i);
    const f = `${i.key}.tsx`
    console.log(f)
    fs.writeFileSync(path.join("output", f), data, { encoding: "utf-8" });
  }
}

createPages();