
"use client";

import { cn, Spacer } from "@heroui/react";

type SevenTabProps = { className?: string };

export default function SevenTab({ className, ...rest }: SevenTabProps) {
    return (
        <div {...rest} className={cn("p-2", className)}>
            <Spacer y={2} />
            <p className="text-lg font-medium text-default-700 mb-1">ExampleSevenTab...</p>
        </div>
    )
}
