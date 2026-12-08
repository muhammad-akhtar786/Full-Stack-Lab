import styles from './ProfileInfo.module.css';

// Shows how to read NESTED properties of an object received through props
function ProfileInfo({ user }) {
  const { username, email, phone, website, address, company } = user;

  // Nested destructuring with a fallback object, in case address is missing
  const { street, suite, city, zipcode, geo } = address ?? {};

  const rows = [
    ['Username', username],
    ['Email', email],
    ['Phone', phone],
    ['Website', website],
    ['Address', `${street}, ${suite}, ${city} ${zipcode}`],
    ['Coordinates', `${geo?.lat ?? 'N/A'}, ${geo?.lng ?? 'N/A'}`], // two levels deep: address.geo.lat
    ['Company', company?.name ?? 'N/A'],
    ['Slogan', company?.catchPhrase ?? 'N/A'],
  ];

  return (
    <dl className={styles.list}>
      {rows.map(([label, value]) => (
        <div key={label} style={{ display: 'contents' }}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export default ProfileInfo;
