
"use client";

import { cn, Spacer } from "@heroui/react";

type TenTabProps = { className?: string };

export default function TenTab({ className, ...rest }: TenTabProps) {
    return (
        <div {...rest} className={cn("p-2", className)}>
            <Spacer y={2} />
            <p className="text-lg font-medium text-default-700 mb-1">ExampleTenTab...</p>
        </div>
    )
}
