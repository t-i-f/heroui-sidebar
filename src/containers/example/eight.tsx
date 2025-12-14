
"use client";

import { cn, Spacer } from "@heroui/react";

type EightTabProps = { className?: string };

export default function EightTab({ className, ...rest }: EightTabProps) {
    return (
        <div {...rest} className={cn("p-2", className)}>
            <Spacer y={2} />
            <p className="text-lg font-medium text-default-700 mb-1">ExampleEightTab...</p>
        </div>
    )
}
