"use client";

import React, { createContext, useContext, useState } from "react";
import { Evidence, BuyerRequest, EvidenceVersion } from "@/types";
import { MOCK_EVIDENCE, MOCK_REQUESTS } from "@/lib/mockData";

interface DataContextType {
    evidence: Evidence[];
    requests: BuyerRequest[];
    addVersion: (evidenceId: string, version: EvidenceVersion, newExpiry?: string) => void;
    fulfillRequest: (requestId: string, evidenceId: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: React.ReactNode }) {
    const [evidence, setEvidence] = useState<Evidence[]>(MOCK_EVIDENCE);
    const [requests, setRequests] = useState<BuyerRequest[]>(MOCK_REQUESTS);

    const addVersion = (evidenceId: string, version: EvidenceVersion, newExpiry?: string) => {
        setEvidence((prev) =>
            prev.map((item) => {
                if (item.id === evidenceId) {
                    return {
                        ...item,
                        versions: [version, ...item.versions],
                        expiryDate: newExpiry || item.expiryDate,
                        lastUpdated: version.uploadDate,
                        status: newExpiry ? "Valid" : item.status, // Auto-update status if new expiry provided
                    };
                }
                return item;
            })
        );
    };

    const fulfillRequest = (requestId: string, evidenceId: string) => {
        setRequests((prev) =>
            prev.map((req) =>
                req.id === requestId
                    ? { ...req, status: "Fulfilled", linkedEvidenceId: evidenceId }
                    : req
            )
        );
    };

    return (
        <DataContext.Provider value={{ evidence, requests, addVersion, fulfillRequest }}>
            {children}
        </DataContext.Provider>
    );
}

export function useData() {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error("useData must be used within a DataProvider");
    }
    return context;
}
