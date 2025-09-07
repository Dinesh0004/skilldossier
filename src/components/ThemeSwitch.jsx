import { Button } from "@/components/ui/button";
import { Sun, Moon } from "lucide-react";

export default function ThemeSwitch({ dark, setDark }) {
    return (
        <Button
            variant="outline"
            className="rounded-2xl"
            onClick={() => setDark(!dark)}
            aria-label="Toggle theme"
        >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
    );
}
