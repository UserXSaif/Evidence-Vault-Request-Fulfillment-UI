"use client";

import { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";
import { useData } from "@/components/providers/DataProvider";
import { BuyerRequest } from "@/types";

interface FulfillRequestModalProps {
    request: BuyerRequest | null;
    onClose: () => void;
}

export function FulfillRequestModal({ request, onClose }: FulfillRequestModalProps) {
    const { evidence, fulfillRequest } = useData();
    const [selectedEvidenceId, setSelectedEvidenceId] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Filter for valid evidence matching the request type (mock logic: match loose string or just show all valid)
    // For simplicity and realism, we'll show all "Valid" evidence.
    const validEvidence = evidence.filter((e) => e.status === "Valid");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!request || !selectedEvidenceId) return;

        setIsSubmitting(true);
        await new Promise((resolve) => setTimeout(resolve, 800)); // Delay

        fulfillRequest(request.id, selectedEvidenceId);
        setIsSubmitting(false);
        onClose();
    };

    if (!request) return null;

    return (
        <Modal
            isOpen={!!request}
            onClose={onClose}
            title="Fulfill Buyer Request"
            description={`Select a document to fulfill the request for "${request.requestedType}".`}
        >
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Select Evidence</label>
                    <Select
                        value={selectedEvidenceId}
                        onChange={(e) => setSelectedEvidenceId(e.target.value)}
                        required
                        className="w-full"
                    >
                        <option value="">-- Choose Document --</option>
                        {validEvidence.map((e) => (
                            <option key={e.id} value={e.id}>
                                {e.name} ({e.type})
                            </option>
                        ))}
                    </Select>
                    <p className="text-xs text-muted-foreground">
                        Only showing Valid documents. To use a new document, add it to the Vault first.
                    </p>
                </div>

                <div className="flex justify-end gap-2 pt-4">
                    <Button type="button" variant="ghost" onClick={onClose}>
                        Cancel
                    </Button>
                    <Button type="submit" disabled={!selectedEvidenceId || isSubmitting} isLoading={isSubmitting}>
                        Fulfill Request
                    </Button>
                </div>
            </form>
        </Modal>
    );
}
