export default function FilterSection({ onFilterChange }) {
  return (
    <div className="filters-section">
      <span style={{ fontWeight: 600, color: '#2d3748' }}>Filters:</span>
      <select className="filter-dropdown" onChange={(e) => onFilterChange('gender', e.target.value)}>
        <option value="">Gender</option>
        <option value="male">Male</option>
        <option value="female">Female</option>
      </select>

       {/* <select className="filter-dropdown" onChange={(e) => onFilterChange('experience', e.target.value)}>
        <option value=""></option>
        <option value="0-5"></option>
        <option value="5-10">5-10 years</option>
        <option value="10+">10+ years</option>
      </select> */}
      
      <select className="filter-dropdown" onChange={(e) => onFilterChange('experience', e.target.value)}>
        <option value="">Experience</option>
        <option value="0-5">0-5 years</option>
        <option value="5-10">5-10 years</option>
        <option value="10+">10+ years</option>
      </select>
      
      <select className="filter-dropdown" onChange={(e) => onFilterChange('fees', e.target.value)}>
        <option value="">Fees</option>
        <option value="0-500">₹0 - ₹500</option>
        <option value="500-1000">₹500 - ₹1000</option>
        <option value="1000+">₹1000+</option>
      </select>
      
      <select className="filter-dropdown" onChange={(e) => onFilterChange('availability', e.target.value)}>
        <option value="">Availability</option>
        <option value="today">Available Today</option>
        <option value="tomorrow">Available Tomorrow</option>
        <option value="week">This Week</option>
      </select>
      
      <span style={{ marginLeft: 'auto', fontWeight: 600, color: '#667eea' }}>
        Sort By: Relevance
      </span>
    </div>
  );
}