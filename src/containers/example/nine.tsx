
"use client";

import { cn, Spacer } from "@heroui/react";

type NineTabProps = { className?: string };

export default function NineTab({ className, ...rest }: NineTabProps) {
    return (
        <div {...rest} className={cn("p-2", className)}>
            <Spacer y={2} />
            <p className="text-lg font-medium text-default-700 mb-1">ExampleNineTab...</p>
        </div>
    )
}
