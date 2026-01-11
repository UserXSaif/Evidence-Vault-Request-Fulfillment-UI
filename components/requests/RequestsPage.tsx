"use client";

import { useState } from "react";
import { useData } from "@/components/providers/DataProvider";
import { BuyerRequest } from "@/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { StatusChip } from "@/components/ui/StatusChip";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/utils";
import { FulfillRequestModal } from "./FulfillRequestModal";
import { CheckCircle2, ChevronRight } from "lucide-react";
import Link from "next/link";

export default function RequestsPage() {
    const { requests, evidence } = useData();
    const [selectedRequest, setSelectedRequest] = useState<BuyerRequest | null>(null);

    // Helper to get evidence name if linked
    const getLinkedEvidenceName = (id?: string) => {
        if (!id) return null;
        return evidence.find((e) => e.id === id)?.name || "Unknown Document";
    };

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Buyer Requests</h1>
                <p className="text-muted-foreground">Review and fulfill document requests from buyers.</p>
            </div>

            <div className="rounded-md border bg-card">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Requested Document</TableHead>
                            <TableHead>Due Date</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Fulfilled With</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {requests.map((req) => (
                            <TableRow key={req.id}>
                                <TableCell className="font-medium">{req.requestedType}</TableCell>
                                <TableCell>{formatDate(req.dueDate)}</TableCell>
                                <TableCell>
                                    <StatusChip status={req.status} />
                                </TableCell>
                                <TableCell className="text-muted-foreground">
                                    {req.linkedEvidenceId ? (
                                        <Link href={`/evidence/${req.linkedEvidenceId}`} className="flex items-center hover:underline text-primary">
                                            <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-500" />
                                            {getLinkedEvidenceName(req.linkedEvidenceId)}
                                        </Link>
                                    ) : (
                                        "-"
                                    )}
                                </TableCell>
                                <TableCell className="text-right">
                                    {req.status === "Pending" ? (
                                        <Button size="sm" onClick={() => setSelectedRequest(req)}>
                                            Fulfill
                                        </Button>
                                    ) : (
                                        <Button variant="ghost" size="sm" disabled>
                                            Fulfilled
                                        </Button>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>

            <FulfillRequestModal
                request={selectedRequest}
                onClose={() => setSelectedRequest(null)}
            />
        </div>
    );
}
