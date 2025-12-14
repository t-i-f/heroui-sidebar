"use client";

import { Button } from "@heroui/react";
import { Icon } from "@iconify/react";
import React from "react";

import { useShallow } from "zustand/react/shallow";
import { useSidebarStore } from "./sidebar-state";

import { useNavigate } from "react-router-dom";

export interface SidebarContentProps {
    children?: React.ReactNode;
    title?: string;
    subtitle?: string;
}

export default function SidebarContent({ children, title, subtitle }: SidebarContentProps) {
    const navigate = useNavigate();


    const [setIsCollapsed, onOpenChange] = useSidebarStore(
        useShallow((state) => [state.setIsCollapsed, state.onOpenChange]),
    )
    return <div id="sidebar-content" className="w-full max-w-2xl flex-1 p-4">
        {/* Title */}
        <div className="flex items-center gap-x-3">
            <Button
                isIconOnly
                className="sm:hidden"
                size="sm"
                variant="flat"
                onPress={() => {
                    setIsCollapsed(false);
                    onOpenChange();
                }}
            >

                <Icon
                    className="text-default-500"
                    icon="solar:sidebar-minimalistic-linear"
                    width={20}
                />
            </Button>
            <h1 className="text-3xl font-bold leading-9 text-default-foreground">
                {/* Settings */}
                {title || "Settings"}
            </h1>
            <Button
                isIconOnly
                size="sm"
                variant="flat"
                onPress={() => navigate(0)}
            >
                <Icon
                    className="text-default-500"
                    icon="solar:refresh-linear"
                    width={20}
                />
            </Button>
        </div>
        <h2 className="mt-2 text-small text-default-500">
            {subtitle || "Manage your account settings and preferences."}
            {/*  */}
        </h2>
        {children}
    </div>

}