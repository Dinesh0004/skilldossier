import { Progress } from "@/components/ui/progress";

export default function Metric({ label, value, progress }) {
    return (
        <div className="p-4 rounded-2xl border border-zinc-200 dark:border-zinc-800">
            <p className="text-sm text-zinc-500">{label}</p>
            <p className="text-xl font-semibold mt-1">{value}</p>
            <Progress value={progress} className="mt-3" />
        </div>
    );
}
