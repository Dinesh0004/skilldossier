import { motion } from "framer-motion";
import { Star, MapPin, ArrowRight, Bookmark, BookmarkCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function MentorCard({ m, bookmarked, onBookmark }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
        >
            <Card className="rounded-3xl h-full flex flex-col">
                <CardHeader className="pb-2">
                    <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-12 w-12">
                                <AvatarImage src={m.avatar} alt={m.name} />
                                <AvatarFallback>
                                    {m.name.split(" ").map((p) => p[0]).join("")}
                                </AvatarFallback>
                            </Avatar>
                            <div>
                                <CardTitle className="text-base">{m.name}</CardTitle>
                                <CardDescription className="line-clamp-1">
                                    {m.role}
                                </CardDescription>
                            </div>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            aria-label={bookmarked ? "Remove bookmark" : "Bookmark mentor"}
                            onClick={onBookmark}
                        >
                            {bookmarked ? (
                                <BookmarkCheck className="h-5 w-5 text-indigo-500" />
                            ) : (
                                <Bookmark className="h-5 w-5" />
                            )}
                        </Button>
                    </div>
                </CardHeader>
                <CardContent className="text-sm flex-1">
                    <div className="flex items-center gap-4 text-zinc-600 dark:text-zinc-300">
                        <span className="inline-flex items-center gap-1">
                            <Star className="h-4 w-4" />
                            {m.rating} ({m.reviews})
                        </span>
                        <span className="inline-flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {m.location}
                        </span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                        {m.expertise.map((e) => (
                            <Badge key={e} variant="secondary" className="rounded-2xl">
                                {e}
                            </Badge>
                        ))}
                    </div>
                    <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                        <div>
                            <p className="text-xl font-semibold">₹{m.price}</p>
                            <p className="text-xs text-zinc-500">per session</p>
                        </div>
                        <div>
                            <p className="text-xl font-semibold">{m.sessions}</p>
                            <p className="text-xs text-zinc-500">sessions</p>
                        </div>
                        <div>
                            <p className="text-xl font-semibold">{m.expertise.length}</p>
                            <p className="text-xs text-zinc-500">skills</p>
                        </div>
                    </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                    <Button className="rounded-2xl flex-1">Book session</Button>
                    <Button variant="outline" className="rounded-2xl">
                        <ArrowRight className="h-4 w-4" />
                    </Button>
                </CardFooter>
            </Card>
        </motion.div>
    );
}
