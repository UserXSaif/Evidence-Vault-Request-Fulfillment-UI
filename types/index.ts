export type DocumentStatus = "Valid" | "Expiring Soon" | "Expired";
export type RequestStatus = "Pending" | "Fulfilled";

export interface EvidenceVersion {
    id: string;
    versionNumber: string; // e.g., "v1.0"
    uploadDate: string; // ISO string
    uploadedBy: string;
    notes: string;
    fileSize: string;
}

export interface Evidence {
    id: string;
    name: string;
    type: string; // e.g., "ISO 9001 Certificate"
    status: DocumentStatus;
    expiryDate: string; // ISO string
    versions: EvidenceVersion[];
    lastUpdated: string; // ISO string
}

export interface BuyerRequest {
    id: string;
    requestedType: string;
    dueDate: string; // ISO string
    status: RequestStatus;
    linkedEvidenceId?: string; // If fulfilled
}
