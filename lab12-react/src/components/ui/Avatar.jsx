// Colour is calculated from the name, so the same person always gets the same colour
function colorFromName(name) {
  let hash = 0;
  for (const char of name) hash = char.charCodeAt(0) + ((hash << 5) - hash);
  return `hsl(${Math.abs(hash) % 360}, 55%, 45%)`;
}

function Avatar({ name, size = 48 }) {
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');

  const style = {
    width: size,
    height: size,
    borderRadius: '50%',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    color: '#ffffff',
    fontWeight: 700,
    fontSize: size * 0.4,
    backgroundColor: colorFromName(name),
  };

  return (
    <span style={style} aria-hidden="true">
      {initials}
    </span>
  );
}

export default Avatar;
