"use client";

import { cn, Spacer } from "@heroui/react";
import * as React from "react";

type ComingSoonProps = { className?: string; children?: React.ReactNode };

const ComingSoon = React.forwardRef<HTMLDivElement, ComingSoonProps>(
    ({ className, children, ...rest }, ref) => {
        return (
            <div {...rest} ref={ref} className={cn("p-2", className)}>
                <Spacer y={2} />
                <p className="text-lg font-medium text-default-700 mb-1">Coming Soon...</p>
                {children}
            </div>
        )
    }
);

export const comingSoon = (content: any = "1"): React.ComponentType<any> => () => <ComingSoon>{content}</ComingSoon>;

ComingSoon.displayName = "ComingSoon";

export default ComingSoon;
