import fs from "fs";
import hb from "handlebars";
import path from "path";
import j from "./config.json";

import helpers from 'handlebars-helpers';

helpers({
    handlebars: hb
});

fs.mkdirSync('output', { recursive: true });

const tab = hb.compile(`
"use client";

import { cn, Spacer } from "@heroui/react";

type {{capitalize key}}TabProps = { className?: string };

export default function {{capitalize key}}Tab({ className, ...rest }: {{capitalize key}}TabProps) {
    return (
        <div {...rest} className={cn("p-2", className)}>
            <Spacer y={2} />
            <p className="text-lg font-medium text-default-700 mb-1">{{capitalize rootkey}}{{capitalize key}}Tab...</p>
        </div>
    )
}
`);


export function createTabs() {
    for (const i of j['routes']) {
        for (const k of i['tabs']) {
            const data = tab({...k, rootkey: i.key});
            fs.mkdirSync(path.join("output", i.key), { recursive: true })
            const f = path.join(i.key, `${k.key}.tsx`)
            console.log(f)
            fs.writeFileSync(path.join("output", f), data, { encoding: "utf-8" });
        }
    }
}

createTabs();