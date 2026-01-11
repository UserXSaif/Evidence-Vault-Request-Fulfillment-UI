"use client";

import { useEffect, useState, useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useData } from "@/components/providers/DataProvider";
import { Evidence } from "@/types";
import { VaultFilters } from "./VaultFilters";
import { Button } from "@/components/ui/Button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { StatusChip } from "@/components/ui/StatusChip";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { Eye, Briefcase } from "lucide-react";

export default function VaultPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const { evidence: data } = useData();

    // State initialization from URL or defaults
    const [search, setSearch] = useState(searchParams.get("q") || "");
    const [typeFilter, setTypeFilter] = useState(searchParams.get("type") || "");
    const [statusFilter, setStatusFilter] = useState(searchParams.get("status") || "");
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

    // Sync state to URL on change
    useEffect(() => {
        const params = new URLSearchParams();
        if (search) params.set("q", search);
        if (typeFilter) params.set("type", typeFilter);
        if (statusFilter) params.set("status", statusFilter);

        // Replace URL without scrolling
        router.replace(`/evidence?${params.toString()}`, { scroll: false });
    }, [search, typeFilter, statusFilter, router]);

    const filteredData = useMemo(() => {
        return data.filter((item) => {
            const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
            const matchType = typeFilter ? item.type === typeFilter : true;
            const matchStatus = statusFilter ? item.status === statusFilter : true;
            return matchSearch && matchType && matchStatus;
        });
    }, [search, typeFilter, statusFilter]);

    const uniqueTypes = Array.from(new Set(data.map((e) => e.type))).sort();

    const toggleSelectAll = () => {
        if (selectedIds.size === filteredData.length) {
            setSelectedIds(new Set());
        } else {
            setSelectedIds(new Set(filteredData.map((e) => e.id)));
        }
    };

    const toggleSelectRow = (id: string) => {
        const newSet = new Set(selectedIds);
        if (newSet.has(id)) {
            newSet.delete(id);
        } else {
            newSet.add(id);
        }
        setSelectedIds(newSet);
    };

    const handleAddToPack = () => {
        alert(`Added ${selectedIds.size} documents to pack! (Mock Action)`);
        setSelectedIds(new Set());
    };

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold tracking-tight">Evidence Vault</h1>
                    <p className="text-muted-foreground">Manage your factory compliance documents.</p>
                </div>
                {selectedIds.size > 0 && (
                    <Button onClick={handleAddToPack} className="animate-in fade-in zoom-in duration-200">
                        <Briefcase className="mr-2 h-4 w-4" />
                        Add {selectedIds.size} to Pack
                    </Button>
                )}
            </div>

            <VaultFilters
                search={search}
                onSearchChange={setSearch}
                typeFilter={typeFilter}
                onTypeFilterChange={setTypeFilter}
                statusFilter={statusFilter}
                onStatusFilterChange={setStatusFilter}
                uniqueTypes={uniqueTypes}
            />

            <div className="rounded-md border bg-card">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead className="w-12">
                                <input
                                    type="checkbox"
                                    className="translate-y-0.5 rounded border-gray-300"
                                    checked={filteredData.length > 0 && selectedIds.size === filteredData.length}
                                    onChange={toggleSelectAll}
                                />
                            </TableHead>
                            <TableHead>Document Name</TableHead>
                            <TableHead>Type</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Expiry Date</TableHead>
                            <TableHead>Ver.</TableHead>
                            <TableHead>Last Updated</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredData.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={8} className="h-24 text-center">
                                    No results found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            filteredData.map((item) => (
                                <TableRow key={item.id} data-state={selectedIds.has(item.id) && "selected"}>
                                    <TableCell>
                                        <input
                                            type="checkbox"
                                            className="translate-y-0.5 rounded border-gray-300"
                                            checked={selectedIds.has(item.id)}
                                            onChange={() => toggleSelectRow(item.id)}
                                        />
                                    </TableCell>
                                    <TableCell className="font-medium">
                                        <Link href={`/evidence/${item.id}`} className="hover:underline text-primary">
                                            {item.name}
                                        </Link>
                                    </TableCell>
                                    <TableCell>{item.type}</TableCell>
                                    <TableCell>
                                        <StatusChip status={item.status} />
                                    </TableCell>
                                    <TableCell>{formatDate(item.expiryDate)}</TableCell>
                                    <TableCell>{item.versions.length}</TableCell>
                                    <TableCell>{formatDate(item.lastUpdated)}</TableCell>
                                    <TableCell className="text-right">
                                        <Link href={`/evidence/${item.id}`}>
                                            <Button variant="ghost" size="icon">
                                                <Eye className="h-4 w-4" />
                                                <span className="sr-only">View</span>
                                            </Button>
                                        </Link>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
