
"use client";

import { cn, Spacer } from "@heroui/react";

type FiveTabProps = { className?: string };

export default function FiveTab({ className, ...rest }: FiveTabProps) {
    return (
        <div {...rest} className={cn("p-2", className)}>
            <Spacer y={2} />
            <p className="text-lg font-medium text-default-700 mb-1">HomeFiveTab...</p>
        </div>
    )
}
