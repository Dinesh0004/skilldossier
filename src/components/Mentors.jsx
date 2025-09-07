import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Search, Star, MapPin } from "lucide-react";
import {
    Card,
    CardHeader,
    CardContent,
    CardFooter,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
    Select,
    SelectTrigger,
    SelectContent,
    SelectItem,
    SelectValue,
} from "@/components/ui/select";
import { MENTORS } from "@/data/mentors";

export default function Mentors() {
    const [query, setQuery] = useState("");
    const [sort, setSort] = useState("top");

    const filtered = useMemo(() => {
        if (!Array.isArray(MENTORS)) return [];

        let res = MENTORS.filter((m) => {
            const name = (m?.name || "").toLowerCase();
            const role = (m?.role || "").toLowerCase();
            return (
                name.includes(query.toLowerCase()) ||
                role.includes(query.toLowerCase())
            );
        });

        if (sort === "price") res = [...res].sort((a, b) => (a.price || 0) - (b.price || 0));
        if (sort === "sessions") res = [...res].sort((a, b) => (b.sessions || 0) - (a.sessions || 0));
        if (sort === "top") res = [...res].sort((a, b) => (b.rating || 0) - (a.rating || 0));

        return res;
    }, [query, sort]);

    return (
        <section className="flex-1 w-full min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-900 px-6 py-8">
            {/* Search + Sort */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 mb-8 w-full">
                <div className="relative flex-1">
                    <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" />
                    <Input
                        placeholder="Search mentors, roles..."
                        className="pl-9 rounded-2xl w-full"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>
                <Select value={sort} onValueChange={setSort}>
                    <SelectTrigger className="w-52 rounded-2xl">
                        <SelectValue placeholder="Sort by" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="top">Top rated</SelectItem>
                        <SelectItem value="price">Lowest price</SelectItem>
                        <SelectItem value="sessions">Most sessions</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            {/* Mentor Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                {filtered.length === 0 && (
                    <p className="text-center text-zinc-500 col-span-full">
                        No mentors found 👀
                    </p>
                )}

                {filtered.map((m) => (
                    <motion.div
                        key={m.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4 }}
                        className="flex w-full"
                    >
                        <Card className="flex-1 flex flex-col rounded-3xl h-full shadow-md hover:shadow-xl transition-shadow duration-300">
                            <CardHeader className="pb-2">
                                <CardTitle className="text-base">{m?.name || "Unknown"}</CardTitle>
                                <CardDescription>{m?.role || "-"}</CardDescription>
                            </CardHeader>

                            <CardContent className="text-sm flex-1 flex flex-col justify-between">
                                <div className="flex items-center gap-4 text-zinc-600 dark:text-zinc-300">
                                    <span className="inline-flex items-center gap-1">
                                        <Star className="h-4 w-4" /> {m?.rating || "-"} ({m?.reviews || 0})
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                        <MapPin className="h-4 w-4" /> {m?.location || "Unknown"}
                                    </span>
                                </div>

                                <div className="mt-3 flex flex-wrap gap-2">
                                    {(m?.expertise || []).map((e) => (
                                        <Badge key={e} variant="secondary" className="rounded-2xl">
                                            {e}
                                        </Badge>
                                    ))}
                                </div>

                                <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                                    <div>
                                        <p className="text-xl font-semibold">₹{m?.price || "-"}</p>
                                        <p className="text-xs text-zinc-500">per session</p>
                                    </div>
                                    <div>
                                        <p className="text-xl font-semibold">{m?.sessions || 0}</p>
                                        <p className="text-xs text-zinc-500">sessions</p>
                                    </div>
                                    <div>
                                        <p className="text-xl font-semibold">
                                            {(m?.expertise || []).length}
                                        </p>
                                        <p className="text-xs text-zinc-500">skills</p>
                                    </div>
                                </div>
                            </CardContent>

                            <CardFooter>
                                <motion.div whileHover={{ scale: 1.05 }} className="w-full">
                                    <Button className="rounded-2xl w-full text-white bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 shadow-md">
                                        Book session
                                    </Button>
                                </motion.div>
                            </CardFooter>
                        </Card>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

