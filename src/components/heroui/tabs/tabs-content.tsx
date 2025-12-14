"use client";

import React from "react";

import { Tab, Tabs } from "@heroui/react";

import { useLocation } from "react-router-dom";

export interface TabsContentProps {
    tabs?: Array<{ href: string; title: string, Component: React.ComponentType<any> }>;
}

export default function TabsContent({ tabs = [] }: TabsContentProps) {
    const { pathname } = useLocation();
    return <Tabs
        fullWidth
        selectedKey={pathname}
        classNames={{
            base: "mt-4",
            cursor: "bg-content1 dark:bg-content1",
            panel: "w-full p-0 pt-4",
        }}
    >
        {tabs.map((tab) => (
            <Tab key={tab.href} href={tab.href} title={tab.title} />
        ))}
    </Tabs>
}