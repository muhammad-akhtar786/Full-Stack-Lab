import Card from './ui/Card';
import styles from './UserCard.module.css';

export default function UserCard({ user }) {
  const name = user?.name ?? 'Unknown name';
  const email = user?.email ?? 'Unknown email';
  const city = user?.address?.city ?? 'Unknown city';
  const company = user?.company?.name ?? 'Unknown company';
  const lat = user?.address?.geo?.lat ?? 'N/A';
  const lng = user?.address?.geo?.lng ?? 'N/A';

  return (
    <Card title={name}>
      <dl className={styles.details}>
        <div className={styles.row}>
          <dt>Email:</dt>
          <dd>{email}</dd>
        </div>
        <div className={styles.row}>
          <dt>City:</dt>
          <dd>{city}</dd>
        </div>
        <div className={styles.row}>
          <dt>Company:</dt>
          <dd>{company}</dd>
        </div>
        <div className={styles.row}>
          <dt>Coordinates:</dt>
          <dd>
            {lat}, {lng}
          </dd>
        </div>
      </dl>
    </Card>
  );
}
