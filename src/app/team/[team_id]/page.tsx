import { Suspense } from "react";
import WorkspaceDashboard from "../../WorkspaceDashboard";

export default function TeamPage() {
    return (
        <Suspense>
            <WorkspaceDashboard />
        </Suspense>
    );
}
