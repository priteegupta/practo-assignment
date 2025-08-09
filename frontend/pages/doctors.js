import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Header from '../components/Header';
import DoctorCard from '../components/DoctorCard';
import FilterSection from '../components/FilterSection';

export default function Doctors() {
  const router = useRouter();
  const { location, specialty } = router.query;
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({});

  useEffect(() => {
    let endpoint = 'http://localhost:4000/api/doctors?';
    if(location) endpoint += `location=${location}&`;
    if(specialty) endpoint += `specialty=${specialty}`;
    
    fetch(endpoint)
      .then(response => response.json())
      .then(data => setDoctors(data))
      .finally(() => setLoading(false));
  }, [location, specialty]);

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  return (
    <div className="doctors-page">
      <Header />
      
      {/* <div className="doctors-header">
        <div className="search-bar-compact">
          <input 
            type="text" 
            placeholder="JP Nagar" 
            className="search-input-compact"
            defaultValue={location}
          />
          <input 
            type="text" 
            placeholder="Dermatologist" 
            className="search-input-compact"
            defaultValue={specialty}
          />
          <button className="search-btn">Search</button>
        </div>
      </div> */}

      <FilterSection onFilterChange={handleFilterChange} />
      
      <div className="results-header">
        <h2 className="results-title">
          {doctors.length} Dermatologists available in {location || 'JP nagar, Bangalore'}
        </h2>
        <p className="results-subtitle">
          Book appointments with minimum wait-time & verified doctor details
        </p>
      </div>

      <div className="doctors-container">
        {loading ? (
          <p>Loading./..</p>
        ) : (
            doctors.map(doctor => (
              <DoctorCard doctor={doctor} key={doctor.id} />
            ))
          )}
      </div>
    </div>
  );
}