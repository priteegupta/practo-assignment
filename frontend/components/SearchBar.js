import { useState } from 'react';
import { useRouter } from 'next/router';

export default function SearchBar() {
  const [location, setLocation] = useState('');
    const [specialty, setSpecialty] = useState('');
const router = useRouter();

  const handleSearch = () => {
    router.push({
      pathname: '/doctors',
      query: { location, specialty }
    });
  };

  return (
    <div className="search-bar">
      <h2>Your home for health</h2>
      <div>
          <input 
            placeholder="Location (e.g., JP Nagar)"
            value={location}
            onChange={e => setLocation(e.target.value)}
        />
  {/* <input 
          placeholder="Search specialty/doctor/hospitals"
          value={specialty}
          onChange={e => setSpecialty(e.target.value)}
        /> */}



        <input 
          placeholder="Search specialty/doctor/hospital"
          value={specialty}
          onChange={e => setSpecialty(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>
    </div>
  )
}