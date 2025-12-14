
"use client";

import { cn, Spacer } from "@heroui/react";

type FourTabProps = { className?: string };

export default function FourTab({ className, ...rest }: FourTabProps) {
    return (
        <div {...rest} className={cn("p-2", className)}>
            <Spacer y={2} />
            <p className="text-lg font-medium text-default-700 mb-1">HomeFourTab...</p>
        </div>
    )
}
