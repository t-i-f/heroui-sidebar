"use client";

import { Button, cn, Select, SelectItem, SelectSection, Spacer, Tooltip } from "@heroui/react";
import { Icon } from "@iconify/react";
import React from "react";
import { useMediaQuery } from "usehooks-ts";

import Sidebar from "./sidebar";
import SidebarDrawer from "./sidebar-drawer";

import { useAuthStore } from "@/components/logto/authStore";
import { sidebarItems } from "@/config/items";
import { siteConfig } from "@/config/site";
import { workspaces } from "@/config/workspaces";
import { Link } from 'react-router-dom';
import { useSidebarStore } from "./sidebar-state";

export default function SidebarWrapper({ children }: { children?: React.ReactNode }) {
  // const { signOut } = useLogto();
  const { isCollapsed, isOpen, setIsCollapsed, onOpenChange } = useSidebarStore()
  const isMobile = useMediaQuery("(max-width: 768px)");
  const suicide = useAuthStore(s => s.setSuicide);

  const onToggle = React.useCallback(() => {
    setIsCollapsed((prev) => !prev);
  }, []);

  return (
    <div className="flex h-dvh w-full gap-4">
      {/* Sidebar */}
      <SidebarDrawer
        className={cn("min-w-[288px] rounded-lg overflow-y-auto overflow-x-hidden", { "min-w-[76px]": isCollapsed })}
        hideCloseButton={true}
        isOpen={isOpen}
        onOpenChange={onOpenChange}
      >
        <div
          className={cn(
            "will-change relative flex h-full w-72 flex-col bg-default-100 p-6 transition-width",
            {
              "w-[83px] items-center px-[6px] py-6": isCollapsed,
            },
          )}
        >
          <div
            className={cn("flex items-center gap-3 pl-2", {
              "justify-center gap-0 pl-0": isCollapsed,
            })}
          >
            <Link to="/"
              className={cn("flex w-full items-center gap-3", {
                "justify-center gap-0": isCollapsed,
              })}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full">
                <img src="/logo.svg" alt="Logo" />
              </div>
              <span
                className={cn("w-full text-small font-bold uppercase opacity-100", {
                  "w-0 opacity-0": isCollapsed,
                })}
              >
                {siteConfig.name}
              </span>
            </Link>
            <div className={cn("flex-end flex", { hidden: isCollapsed })}>
              <Icon
                className="cursor-pointer dark:text-primary-foreground/60 [&>g]:stroke-[1px]"
                icon="solar:round-alt-arrow-left-line-duotone"
                width={24}
                onClick={isMobile ? onOpenChange : onToggle}
              />
            </div>
          </div>
          <Spacer y={6} />

          <div className="flex flex-col">
            <Select
              disableSelectorIconRotation
              aria-label="Select workspace"
              className="px-1"
              classNames={{
                trigger:
                  "min-h-14 bg-transparent border-small border-default-200 dark:border-default-100 data-[hover=true]:border-default-500 dark:data-[hover=true]:border-default-200 data-[hover=true]:bg-transparent",
              }}
              defaultSelectedKeys={["1"]}
              items={workspaces}
              listboxProps={{
                bottomContent: (
                  <Button
                    className="bg-default-100 text-center text-foreground"
                    size="sm"
                    onPress={() => console.log("on create workspace")}
                  >
                    New Workspace
                  </Button>
                ),
              }}
              placeholder="Select workspace"
              renderValue={(items) => {
                return items.map((item) => (
                  <div key={item.key} className="ml-1 flex flex-col gap-y-0.5">
                    <span className="text-tiny leading-4">Elon Musk</span>
                    <span className="text-tiny text-default-400">{item.data?.label}</span>
                  </div>
                ));
              }}
              selectorIcon={
                <Icon color="hsl(var(--heroui-default-500))" icon="lucide:chevrons-up-down" />
              }
              startContent={
                <div className="relative h-10 w-10 flex-none rounded-full border-small border-default-300">
                  <Icon
                    className="ml-2 mt-2 text-default-500"
                    icon="solar:users-group-rounded-linear"
                    width={24}
                  />
                </div>
              }
            >
              {(section) => (
                <SelectSection
                  key={section.value}
                  hideSelectedIcon
                  showDivider
                  aria-label={section.label}
                  items={section.items}
                  title={section.label}
                >
                  {/* @ts-ignore */}
                  {(item) => (
                    <SelectItem key={item.value} aria-label={item.label} textValue={item.label}>
                      <div className="flex flex-row items-center justify-between gap-1">
                        <span>{item.label}</span>
                        <div className="flex h-6 w-6 items-center justify-center rounded-full border-small border-default-300">
                          <Icon
                            className="text-default-500"
                            icon="solar:users-group-rounded-linear"
                            width={16}
                          />
                        </div>
                      </div>
                    </SelectItem>
                  )}
                </SelectSection>
              )}
            </Select>
          </div>

          <Spacer y={6} />

          <Sidebar
            defaultSelectedKey="home"
            iconClassName="group-data-[selected=true]:text-default-50"
            isCompact={isCollapsed}
            itemClasses={{
              base: "px-3 rounded-large data-[selected=true]:!bg-foreground",
              title: "group-data-[selected=true]:text-default-50",
            }}
            items={sidebarItems}
          />

          <Spacer y={8} />

          <div
            className={cn("mt-auto flex flex-col", {
              "items-center": isCollapsed,
            })}
          >
            <Tooltip content="Log Out" isDisabled={!isCollapsed} placement="right">
              <Button
                onPress={async () => await suicide(true)}
                className={cn("justify-start text-default-500 data-[hover=true]:text-foreground", {
                  "justify-center": isCollapsed,
                })}
                isIconOnly={isCollapsed}
                startContent={
                  isCollapsed ? null : (
                    <Icon
                      className="flex-none rotate-180 text-default-500"
                      icon="solar:logout-outline"
                      width={24}
                    />
                  )
                }
                variant="light"
              >
                {isCollapsed ? (
                  <Icon
                    className="rotate-180 text-default-500"
                    icon="solar:logout-outline"
                    width={24}
                  />
                ) : (
                  "Log Out"
                )}
              </Button>
            </Tooltip>

            {isCollapsed && (
              <Button
                isIconOnly
                className="flex h-10 w-10 text-default-600"
                size="sm"
                variant="light"
              >
                <Icon
                  className="cursor-pointer dark:text-primary-foreground/60 [&>g]:stroke-[1px]"
                  height={24}
                  icon="solar:round-alt-arrow-right-line-duotone"
                  width={24}
                  onClick={onToggle}
                />
              </Button>
            )}
          </div>
        </div>
      </SidebarDrawer>
      <div className="flex-1 w-full max-h-screen overflow-x-hidden overflow-y-auto">
        {children}
      </div>
    </div>
  );
}
