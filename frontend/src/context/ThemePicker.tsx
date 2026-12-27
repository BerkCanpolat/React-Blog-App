import { useTheme, type Theme } from "./ThemeContext";

interface ThemeChoice {
    value: Theme;
    label: string;
}

const choices: ThemeChoice[] = [
    { value: "light", label: "Açık" },
    { value: "dark", label: "Koyu" },
    { value: "system", label: "Sistem" },
];

export function ThemePicker() {
    const { theme, setTheme } = useTheme();

    return (
        <div className="inline-flex gap-1 rounded-xl border border-border bg-surface p-1">
            {choices.map(({ value, label }) => (
                <button
                    key={value}
                    type="button"
                    onClick={() => setTheme(value)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium ${
                        theme === value
                            ? "bg-action text-on-primary"
                            : "text-muted hover:bg-subtle hover:text-primary"
                    }`}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}