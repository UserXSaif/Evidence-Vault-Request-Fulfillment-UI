import { BuyerRequest, Evidence } from "@/types";

export const MOCK_EVIDENCE: Evidence[] = [
    {
        id: "ev_001",
        name: "ISO 9001:2015 Certification",
        type: "Assessment",
        status: "Valid",
        expiryDate: "2026-12-31T00:00:00Z",
        lastUpdated: "2025-12-01T10:00:00Z",
        versions: [
            {
                id: "v_1",
                versionNumber: "v1.0",
                uploadDate: "2024-01-15T09:00:00Z",
                uploadedBy: "John Doe",
                notes: "Initial certification",
                fileSize: "2.4 MB"
            },
            {
                id: "v_2",
                versionNumber: "v2.0",
                uploadDate: "2025-12-01T10:00:00Z",
                uploadedBy: "Jane Smith",
                notes: "Renewal 2025",
                fileSize: "2.6 MB"
            }
        ]
    },
    {
        id: "ev_002",
        name: "Safety Audit Report",
        type: "Audit",
        status: "Expiring Soon",
        expiryDate: "2026-02-01T00:00:00Z",
        lastUpdated: "2025-02-01T14:30:00Z",
        versions: [
            {
                id: "v_3",
                versionNumber: "v1.0",
                uploadDate: "2025-02-01T14:30:00Z",
                uploadedBy: "Safety Team",
                notes: "Annual audit",
                fileSize: "5.1 MB"
            }
        ]
    },
    {
        id: "ev_003",
        name: "Carbon Emissions Data",
        type: "Report",
        status: "Expired",
        expiryDate: "2025-01-01T00:00:00Z",
        lastUpdated: "2024-01-01T09:15:00Z",
        versions: [
            {
                id: "v_4",
                versionNumber: "v1.0",
                uploadDate: "2024-01-01T09:15:00Z",
                uploadedBy: "Ops Manager",
                notes: "2024 Report",
                fileSize: "1.2 MB"
            }
        ]
    },
    {
        id: "ev_004",
        name: "Business License",
        type: "Legal",
        status: "Valid",
        expiryDate: "2027-06-30T00:00:00Z",
        lastUpdated: "2024-06-30T11:00:00Z",
        versions: [
            {
                id: "v_5",
                versionNumber: "v3.2",
                uploadDate: "2024-06-30T11:00:00Z",
                uploadedBy: "Legal Dept",
                notes: "State license renewal",
                fileSize: "0.8 MB"
            }
        ]
    },
    {
        id: "ev_005",
        name: "Factory Inspection Result",
        type: "Inspection",
        status: "Valid",
        expiryDate: "2026-08-15T00:00:00Z",
        lastUpdated: "2025-08-15T15:45:00Z",
        versions: [
            {
                id: "v_6",
                versionNumber: "v1.0",
                uploadDate: "2025-08-15T15:45:00Z",
                uploadedBy: "Quality Assurance",
                notes: "Q3 Inspection",
                fileSize: "3.3 MB"
            }
        ]
    }
];

export const MOCK_REQUESTS: BuyerRequest[] = [
    {
        id: "req_001",
        requestedType: "Labor Policy 2025",
        dueDate: "2026-02-15T00:00:00Z",
        status: "Pending"
    },
    {
        id: "req_002",
        requestedType: "Waste Management Plan",
        dueDate: "2026-01-20T00:00:00Z",
        status: "Fulfilled",
        linkedEvidenceId: "ev_003" // Fulfilled by expired doc? Just mock.
    },
    {
        id: "req_003",
        requestedType: "Fire Safety Certificate",
        dueDate: "2026-03-01T00:00:00Z",
        status: "Pending"
    }
];
