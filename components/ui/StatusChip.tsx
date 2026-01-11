import * as React from "react";
import { cn } from "@/lib/utils";
import { DocumentStatus, RequestStatus } from "@/types";
import { CheckCircle2, Clock, AlertTriangle, CloudUpload } from "lucide-react";

type StatusType = DocumentStatus | RequestStatus | "Draft";

interface StatusChipProps {
    status: StatusType;
    className?: string;
}

export function StatusChip({ status, className }: StatusChipProps) {
    const getStyles = (s: StatusType) => {
        switch (s) {
            case "Valid":
            case "Fulfilled":
                return "bg-emerald-50 text-emerald-700 border-emerald-200";
            case "Expiring Soon":
                return "bg-amber-50 text-amber-700 border-amber-200";
            case "Expired":
                return "bg-rose-50 text-rose-700 border-rose-200";
            case "Pending":
                return "bg-blue-50 text-blue-700 border-blue-200";
            default:
                return "bg-gray-100 text-gray-700 border-gray-200";
        }
    };

    const getIcon = (s: StatusType) => {
        switch (s) {
            case "Valid":
            case "Fulfilled":
                return <CheckCircle2 className="mr-1.5 h-3.5 w-3.5" />;
            case "Expiring Soon":
                return <Clock className="mr-1.5 h-3.5 w-3.5" />;
            case "Expired":
                return <AlertTriangle className="mr-1.5 h-3.5 w-3.5" />;
            case "Pending":
                return <CloudUpload className="mr-1.5 h-3.5 w-3.5" />; // Or a spinner/clock
            default:
                return null;
        }
    };

    return (
        <span
            className={cn(
                "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
                getStyles(status),
                className
            )}
        >
            {getIcon(status)}
            {status}
        </span>
    );
}
