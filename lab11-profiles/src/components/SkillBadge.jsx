function SkillBadge({ label, color = "#2563eb" }) {
  const badgeStyle = {
    display: "inline-block",
    backgroundColor: color,
    color: "#ffffff",
    padding: "0.25rem 0.65rem",
    borderRadius: "9999px",
    fontSize: "0.8rem",
    fontWeight: 600,
  };

  return <span style={badgeStyle}>{label}</span>;
}

export default SkillBadge;
