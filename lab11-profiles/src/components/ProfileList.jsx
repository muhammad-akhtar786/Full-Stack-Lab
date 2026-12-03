import ProfileCard from "./ProfileCard";
import styles from "./ProfileList.module.css";

function ProfileList({ profiles, onContact }) {
  return (
    <section className={styles.container}>
      <h2 className={styles.heading}>Team Directory</h2>
      <div className={styles.grid}>
        {profiles.map((profile) =>
          profile.id === 1 ? (
            <ProfileCard
              key={profile.id}
              name={profile.name}
              role={profile.role}
              level={profile.level}
              isAvailable={profile.isAvailable}
              skills={profile.skills}
              email={profile.email}
              onContact={onContact}
            >
              <p>Mentor of the month</p>
            </ProfileCard>
          ) : (
            <ProfileCard
              key={profile.id}
              name={profile.name}
              role={profile.role}
              level={profile.level}
              isAvailable={profile.isAvailable}
              skills={profile.skills}
              email={profile.email}
              onContact={onContact}
            />
          )
        )}
      </div>
    </section>
  );
}

export default ProfileList;
