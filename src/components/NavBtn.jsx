export default function NavBtn({ label, active, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-colors
        ${active
                    ? "bg-black text-white dark:bg-white dark:text-black border border-zinc-300"
                    : "bg-transparent text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
        >
            {label}
        </button>
    );
}