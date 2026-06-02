import { Suspense } from "react";
import WorkspaceDashboard from "../../WorkspaceDashboard";

export default function BrandDashboardPage() {
    return (
        <Suspense>
            <WorkspaceDashboard />
        </Suspense>
    );
}
