import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function ApplyDialog() {
    const [open, setOpen] = useState(false);
    const [data, setData] = useState({ name: "", email: "", track: "Frontend" });

    const submit = () => {
        if (!data.name || !data.email) {
            toast.error("Please fill in all required fields");
            return;
        }
        setOpen(false);
        toast.success("Application submitted! We will contact you shortly.");
    };

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="rounded-2xl">Apply</Button>
            </DialogTrigger>
            <DialogContent className="rounded-3xl">
                <DialogHeader>
                    <DialogTitle>Quick Apply</DialogTitle>
                    <DialogDescription>
                        Tell us a bit about you and your interests.
                    </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-2">
                    <div className="grid gap-2">
                        <Label htmlFor="aname">Name</Label>
                        <Input
                            id="aname"
                            value={data.name}
                            onChange={(e) => setData({ ...data, name: e.target.value })}
                            className="rounded-2xl"
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label htmlFor="aemail">Email</Label>
                        <Input
                            id="aemail"
                            type="email"
                            value={data.email}
                            onChange={(e) => setData({ ...data, email: e.target.value })}
                            className="rounded-2xl"
                        />
                    </div>
                    <div className="grid gap-2">
                        <Label>Track</Label>
                        <Select
                            value={data.track}
                            onValueChange={(v) => setData({ ...data, track: v })}
                        >
                            <SelectTrigger className="rounded-2xl">
                                <SelectValue placeholder="Select a track" />
                            </SelectTrigger>
                            <SelectContent>
                                {[
                                    "Frontend",
                                    "Backend",
                                    "Full-stack",
                                    "Data Science",
                                    "Cloud & DevOps",
                                    "Cybersecurity",
                                ].map((t) => (
                                    <SelectItem key={t} value={t}>
                                        {t}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <DialogFooter>
                    <Button onClick={submit} className="rounded-2xl">
                        Submit
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
