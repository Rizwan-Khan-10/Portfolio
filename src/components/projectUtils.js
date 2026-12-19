// first few technologies of a project, used for the chips on the card
export function techTags(project, max = 5) {
    const t = project.techStack || {};
    const all = [t.frontend, t.backend, t.db].flat().filter(Boolean);
    return { shown: all.slice(0, max), extra: Math.max(0, all.length - max) };
}
