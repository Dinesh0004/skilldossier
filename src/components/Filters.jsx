import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SKILLS } from "../data/mentors";

export default function Filters({ skill, setSkill }) {
    return (
        <div className="space-y-3">
            <Select value={skill} onValueChange={setSkill}>
                <SelectTrigger className="rounded-2xl" aria-label="Filter by skill">
                    <SelectValue placeholder="By skill" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="All">All skills</SelectItem>
                    {SKILLS.map((s) => (
                        <SelectItem value={s} key={s}>
                            {s}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
            <p className="text-xs text-zinc-500">
                Tip: combine search + filters to find the perfect mentor.
            </p>
        </div>
    );
}
