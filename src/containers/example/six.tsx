
"use client";

import { cn, Spacer } from "@heroui/react";

type SixTabProps = { className?: string };

export default function SixTab({ className, ...rest }: SixTabProps) {
    return (
        <div {...rest} className={cn("p-2", className)}>
            <Spacer y={2} />
            <p className="text-lg font-medium text-default-700 mb-1">ExampleSixTab...</p>
        </div>
    )
}
