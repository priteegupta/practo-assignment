import { useState } from 'react';
import { useRouter } from 'next/router';

export default function SearchSection() {
  const [location, setLocation] = useState('');
  const [specialty, setSpecialty] = useState('');
  const router = useRouter();

  const handleSearch = () => {
    router.push({
      pathname: '/doctors',
      query: { location, specialty }
    });
  };

  const categories = [
    'Dentist', 'Gynecologist/Obstetrician', 'General Physician', 
    'Dermatologist', 'Ear-nose-throat (ent) Specialist', 'Homeopath', 'Ayurveda'
  ];

  return (
    <section className="hero-section">
      <h1 className="hero-title">Your home for health</h1>
      <p className="hero-subtitle">Find and Book</p>
      
      <div className="search-section">
           <h2 className="search-title">What are you looking for?</h2>
       
        <div className="search-form">
          <input 
            type="text"
            placeholder="Search location"
            value={location}
            onChange={(e) =>   setLocation(e.target.value)}
            className="search-input"
          />
          <input 
            type="text"
            placeholder="Search doctors, clinics, hospitals, etc."
            value={specialty}
            onChange={(e) => setSpecialty(e.target.value)}
            className="search-input"
          />
          <button onClick={handleSearch} className="search-btn">
            Search
          </button>
        </div>
      </div>
{/* /category section */}
      <div className="category-section">
        <div className="category-pills">
          {categories.map((category, index) => (
            <span key={index} className="category-pill">
              {category}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}