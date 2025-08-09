export default function DoctorCard({ doctor }) {
  
  const getInitials = (name) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  return (
    <div className="doctor-card">
      <div className="doctor-info">
        <div className="doctor-avatar">
          {getInitials(doctor.name)}
        </div>
        
        <div className="doctor-details">
          <h3 className="doctor-name">{doctor.name}</h3>
          <p className="doctor-specialty">{doctor.specialty}</p>
          <p className="doctor-experience">{doctor.years_experience} years experience overall</p>
          
          <div className="doctor-location">
            <span>📍</span>
            <span>{doctor.location}, Bangalore • {doctor.clinic}</span>
          </div>
          
          <div className="doctor-stats">
            <div className="stat-item">
              <span className="rating">{doctor.rating}%</span>
              <span>{doctor.stories} Patient Stories</span>
            </div>
            
            {doctor.available && (
              <div className="stat-item">
                <span className="availability">● Available Today</span>
              </div>
            )}
          </div>
          
          <div className="doctor-actions">
            <button className="book-btn">
              Book Clinic Visit
              <br />
              
                            {/* <br /> */}

              <small>No Booking Fee </small>
            </button>
            <button className="   contact-btn">
                      📞 Contact Clinic
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}