import { Suspense } from "react";
import VaultPage from "@/components/vault/VaultPage";

export default function EvidenceRoute() {
    return (
        <Suspense fallback={<div className="p-6">Loading vault...</div>}>
            <VaultPage />
        </Suspense>
    );
}
