export default function DetailMeta({
  role,
  contributors,
  achievement,
  achievements,
}) {
  const achievementItems = achievements || achievement;
  const achievementList = Array.isArray(achievementItems)
    ? achievementItems
    : achievementItems
      ? [achievementItems]
      : [];

  if (
    !role &&
    (!contributors || contributors.length === 0) &&
    achievementList.length === 0
  )
    return null;

  return (
    <div
      style={{
        display: "grid",
        gap: "0.4rem",
        marginTop: "1.25rem",
        marginBottom: "1.25rem",
        color: "#444",
        fontSize: 16,
        lineHeight: 1.6,
      }}
    >
      {role && (
        <div>
          <div style={{ fontWeight: "bold" }}>My Role:</div>
          <div>{role}</div>
        </div>
      )}
      {contributors?.length > 0 && (
        <div>
          <div style={{ fontWeight: "bold" }}>Teammates:</div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "0.5rem",
              flexDirection: "column",
            }}
          >
            {contributors.map((contributor) => (
              <span key={contributor}>{contributor}</span>
            ))}
          </div>
        </div>
      )}
      {achievementList.length > 0 && (
        <div>
          <div style={{ fontWeight: "bold" }}>Achievement:</div>
          {achievementList.map((item) => (
            <div key={item}>{item}</div>
          ))}
        </div>
      )}
    </div>
  );
}
