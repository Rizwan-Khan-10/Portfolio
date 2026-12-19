import { useState } from "react";

const STATUS = {
    live: { label: "Live", dot: "bg-green-500", cls: "text-green-700 dark:text-green-300 bg-green-500/15" },
    dev: { label: "In development", dot: "bg-amber-500", cls: "text-amber-700 dark:text-amber-300 bg-amber-500/15" },
    preview: { label: "Preview", dot: "bg-blue-500", cls: "text-blue-700 dark:text-blue-300 bg-blue-500/15" },
    offline: { label: "Currently offline", dot: "bg-red-500", cls: "text-red-700 dark:text-red-300 bg-red-500/15" },
    archived: { label: "Archived", dot: "bg-gray-400", cls: "text-muted bg-line/60" },
    local: { label: "Runs locally", dot: "bg-gray-400", cls: "text-muted bg-line/60" },
};

export function StatusBadge({ status }) {
    const s = STATUS[status];
    if (!s) return null;
    return (
        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold backdrop-blur ${s.cls}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${s.dot} ${status === "live" ? "animate-pulse" : ""}`} />
            {s.label}
        </span>
    );
}

const SIZES = {
    sm: "w-9 h-9 text-sm",
    lg: "w-20 h-20 text-2xl",
};

// Logo order: project.logo (local import) -> favicon of project.logoDomain -> initials
export function ProjectLogo({ project, size = "sm" }) {
    const [failed, setFailed] = useState(false);
    const initials = project.name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase();

    const src =
        project.logo ||
        (project.logoDomain && !failed
            ? `https://www.google.com/s2/favicons?domain=${project.logoDomain}&sz=128`
            : null);

    const box = `${SIZES[size]} shrink-0 rounded-xl`;

    if (src) {
        return (
            <img
                src={src}
                alt=""
                onError={() => setFailed(true)}
                className={`${box} object-contain bg-white p-1.5 border border-line`}
            />
        );
    }
    return (
        <div className={`${box} flex items-center justify-center font-display font-bold bg-accent text-accent-ink`}>
            {initials}
        </div>
    );
}

// Image area used when a project has no screenshots yet
export function ImagePlaceholder({ project, className = "" }) {
    return (
        <div
            className={`relative w-full flex flex-col items-center justify-center gap-3 bg-bg ${className}`}
            style={{
                backgroundImage:
                    "linear-gradient(var(--line) 1px, transparent 1px), linear-gradient(90deg, var(--line) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
            }}
        >
            <ProjectLogo project={project} size="lg" />
            <span className="text-xs text-muted">Screenshots coming soon</span>
        </div>
    );
}
