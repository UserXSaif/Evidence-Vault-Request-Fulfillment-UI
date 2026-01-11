"use client";

import { useData } from "@/components/providers/DataProvider";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Upload, FileText, Calendar, Clock, User } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { StatusChip } from "@/components/ui/StatusChip";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/Table";
import { formatDate } from "@/lib/utils";
import { useState } from "react";
import { UploadVersionModal } from "./UploadVersionModal";

export default function EvidenceDetailPage() {
    const { id } = useParams();
    const router = useRouter();
    const { evidence, addVersion } = useData();
    const [isUploadOpen, setIsUploadOpen] = useState(false);

    const doc = evidence.find((e) => e.id === id);

    if (!doc) {
        return (
            <div className="text-center py-12">
                <h2 className="text-xl font-semibold">Document Not Found</h2>
                <Button onClick={() => router.push("/evidence")} className="mt-4">
                    Return to Vault
                </Button>
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in duration-300">
            <div className="flex items-start justify-between">
                <div className="space-y-1">
                    <Button
                        variant="ghost"
                        className="pl-0 text-muted-foreground hover:text-foreground mb-2"
                        onClick={() => router.push("/evidence")}
                    >
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Vault
                    </Button>
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl font-bold tracking-tight">{doc.name}</h1>
                        <StatusChip status={doc.status} />
                    </div>
                    <p className="text-muted-foreground">
                        {doc.type} • Last updated {formatDate(doc.lastUpdated)}
                    </p>
                </div>
                <Button onClick={() => setIsUploadOpen(true)}>
                    <Upload className="mr-2 h-4 w-4" />
                    Upload New Version
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                    <div className="rounded-xl border bg-card text-card-foreground shadow-sm">
                        <div className="p-6 border-b">
                            <h3 className="text-lg font-semibold">Version History</h3>
                        </div>
                        <div className="p-0">
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Version</TableHead>
                                        <TableHead>Upload Date</TableHead>
                                        <TableHead>Uploaded By</TableHead>
                                        <TableHead>Notes</TableHead>
                                        <TableHead>Size</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {doc.versions.map((v) => (
                                        <TableRow key={v.id}>
                                            <TableCell className="font-medium">
                                                <div className="flex items-center gap-2">
                                                    <FileText className="h-4 w-4 text-muted-foreground" />
                                                    {v.versionNumber}
                                                </div>
                                            </TableCell>
                                            <TableCell>{formatDate(v.uploadDate)}</TableCell>
                                            <TableCell>{v.uploadedBy}</TableCell>
                                            <TableCell className="max-w-[200px] truncate" title={v.notes}>
                                                {v.notes}
                                            </TableCell>
                                            <TableCell>{v.fileSize}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 space-y-4">
                        <h3 className="font-semibold text-lg">Metadata</h3>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground flex items-center gap-2">
                                    <Calendar className="h-4 w-4" /> Expiry Date
                                </span>
                                <span className="font-medium">{formatDate(doc.expiryDate)}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground flex items-center gap-2">
                                    <Clock className="h-4 w-4" /> Frequency
                                </span>
                                <span className="font-medium">Annual</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-muted-foreground flex items-center gap-2">
                                    <User className="h-4 w-4" /> Owner
                                </span>
                                <span className="font-medium">Compliance Team</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <UploadVersionModal
                isOpen={isUploadOpen}
                onClose={() => setIsUploadOpen(false)}
                onSubmit={(v, expiry) => addVersion(doc.id, v, expiry)}
            />
        </div>
    );
}
