
"use client";

import { cn, Spacer } from "@heroui/react";

type ThreeTabProps = { className?: string };

export default function ThreeTab({ className, ...rest }: ThreeTabProps) {
    return (
        <div {...rest} className={cn("p-2", className)}>
            <Spacer y={2} />
            <p className="text-lg font-medium text-default-700 mb-1">HomeThreeTab...</p>
        </div>
    )
}
