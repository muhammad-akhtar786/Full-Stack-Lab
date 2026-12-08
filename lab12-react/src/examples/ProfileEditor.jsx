import { useState } from 'react';

// State can hold an OBJECT. Never change it directly: build a new object with the spread operator.
function ProfileEditor() {
  const [profile, setProfile] = useState({ name: 'Ali', city: 'Islamabad', age: 20 });

  // One handler for many inputs: the input's "name" attribute tells us which field changed
  const handleChange = (event) => {
    const { name, value } = event.target;
    setProfile((current) => ({ ...current, [name]: value }));
  };

  return (
    <div>
      <input name="name" value={profile.name} onChange={handleChange} />
      <input name="city" value={profile.city} onChange={handleChange} />
      <input name="age" type="number" value={profile.age} onChange={handleChange} />
      <p>
        {profile.name} lives in {profile.city} and is {profile.age} years old.
      </p>
    </div>
  );
}

export default ProfileEditor;
