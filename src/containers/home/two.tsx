
"use client";

import { cn, Spacer } from "@heroui/react";

type TwoTabProps = { className?: string };

export default function TwoTab({ className, ...rest }: TwoTabProps) {
    return (
        <div {...rest} className={cn("p-2", className)}>
            <Spacer y={2} />
            <p className="text-lg font-medium text-default-700 mb-1">HomeTwoTab...</p>
        </div>
    )
}
