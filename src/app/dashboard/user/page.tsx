import DailyTimeline from "../../../../components/timeline/DailyTimeline";

export default function DashboardPage() {
    return (
        <div className="max-w-5xl mx-auto">
            <header className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Good Morning, Bhanura</h1>
                <p className="text-gray-500 mt-1">Here is how your day is shaping up.</p>
            </header>

            <DailyTimeline />
        </div>
    );
}