import SkillList from "./SkillList";
import styles from "./ProfileCard.module.css";

function ProfileCard({
  name,
  role,
  level,
  isAvailable = true,
  skills = [],
  email,
  onContact,
  children,
}) {
  const cardClassName = `${styles.card} ${
    isAvailable ? styles.available : styles.unavailable
  }`;

  return (
    <article className={cardClassName}>
      <div>
        <div className={styles.headerRow}>
          <div>
            <h2 className={styles.name}>{name}</h2>
            <p className={styles.role}>{role}</p>
          </div>
          <span
            className={`${styles.statusBadge} ${
              isAvailable ? styles.statusAvailable : styles.statusUnavailable
            }`}
          >
            {isAvailable ? "Available" : "Not available"}
          </span>
        </div>

        <p className={styles.email}>{email}</p>

        <div className={styles.levelSection}>
          <div className={styles.levelLabel}>
            <span>Skill Level</span>
            <span>{level}%</span>
          </div>
          <div className={styles.levelTrack}>
            <div
              className={styles.levelFill}
              style={{ width: `${level}%` }}
            />
          </div>
        </div>

        <SkillList skills={skills} />

        {children && <div className={styles.extra}>{children}</div>}
      </div>

      <button
        type="button"
        className={styles.contactBtn}
        onClick={() => onContact(name)}
      >
        Contact
      </button>
    </article>
  );
}

export default ProfileCard;
