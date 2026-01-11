"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { EvidenceVersion } from "@/types";

interface UploadVersionModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (version: EvidenceVersion, newExpiry?: string) => void;
}

export function UploadVersionModal({ isOpen, onClose, onSubmit }: UploadVersionModalProps) {
    const [notes, setNotes] = useState("");
    const [expiryDate, setExpiryDate] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file || !notes) return;

        setIsSubmitting(true);

        // Simulate network delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        const newVersion: EvidenceVersion = {
            id: `v_${Date.now()}`,
            versionNumber: `v${Math.floor(Math.random() * 10)}.0`, // Mock version
            uploadDate: new Date().toISOString(),
            uploadedBy: "Current User",
            notes,
            fileSize: `${(file.size / 1024 / 1024).toFixed(2)} MB`,
        };

        onSubmit(newVersion, expiryDate ? new Date(expiryDate).toISOString() : undefined);
        setIsSubmitting(false);
        handleClose();
    };

    const handleClose = () => {
        setNotes("");
        setExpiryDate("");
        setFile(null);
        setIsSubmitting(false);
        onClose();
    };

    return (
        <Modal
            isOpen={isOpen}
            onClose={handleClose}
            title="Upload New Version"
            description="Add a new version of this document. This may update the document status."
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium">File Upload *</label>
                    <Input
                        type="file"
                        required
                        onChange={(e) => setFile(e.target.files?.[0] || null)}
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">Version Notes *</label>
                    <Input
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="e.g. Renewed license for 2026"
                        required
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-medium">New Expiry Date (Optional)</label>
                    <Input
                        type="date"
                        value={expiryDate}
                        onChange={(e) => setExpiryDate(e.target.value)}
                    />
                    <p className="text-xs text-muted-foreground">
                        Setting a future date will mark the document as Valid.
                    </p>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                    <Button type="button" variant="ghost" onClick={handleClose}>
                        Cancel
                    </Button>
                    <Button type="submit" disabled={!file || !notes || isSubmitting} isLoading={isSubmitting}>
                        Upload Version
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
