export default function SkillIcon({ skill, className = "" }) {
  if (skill.img) {
    return <img src={skill.img} alt="" className={`rounded-md object-contain ${className}`} />;
  }
  const { Icon } = skill;
  return <Icon className={`${skill.color ? "" : "text-ink"} ${className}`} style={skill.color ? { color: skill.color } : undefined} />;
}
