"use client";

import * as React from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";

interface VaultFiltersProps {
    search: string;
    onSearchChange: (val: string) => void;
    typeFilter: string;
    onTypeFilterChange: (val: string) => void;
    statusFilter: string;
    onStatusFilterChange: (val: string) => void;
    uniqueTypes: string[];
}

export function VaultFilters({
    search,
    onSearchChange,
    typeFilter,
    onTypeFilterChange,
    statusFilter,
    onStatusFilterChange,
    uniqueTypes,
}: VaultFiltersProps) {
    const hasActiveFilters = search || typeFilter || statusFilter;

    const clearFilters = () => {
        onSearchChange("");
        onTypeFilterChange("");
        onStatusFilterChange("");
    };

    return (
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between pb-6">
            <div className="flex flex-1 flex-col sm:flex-row gap-3 w-full sm:w-auto">
                <div className="relative w-full sm:w-64">
                    <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                        placeholder="Search documents..."
                        className="pl-9"
                        value={search}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>

                <div className="w-full sm:w-40">
                    <Select
                        value={typeFilter}
                        onChange={(e) => onTypeFilterChange(e.target.value)}
                    >
                        <option value="">All Types</option>
                        {uniqueTypes.map((t) => (
                            <option key={t} value={t}>
                                {t}
                            </option>
                        ))}
                    </Select>
                </div>

                <div className="w-full sm:w-40">
                    <Select
                        value={statusFilter}
                        onChange={(e) => onStatusFilterChange(e.target.value)}
                    >
                        <option value="">All Statuses</option>
                        <option value="Valid">Valid</option>
                        <option value="Expiring Soon">Expiring Soon</option>
                        <option value="Expired">Expired</option>
                    </Select>
                </div>

                {hasActiveFilters && (
                    <Button
                        variant="ghost"
                        onClick={clearFilters}
                        className="h-10 px-3 text-muted-foreground hover:text-foreground"
                    >
                        Reset
                        <X className="ml-2 h-4 w-4" />
                    </Button>
                )}
            </div>
        </div>
    );
}
