export default function BottomNavigation() {
  const navItems = [
    {
      title: "Consult with a doctor",
      description: "Trusted doctors available 24/7",
      icon: "👨‍⚕️"
    },
    {
      title: "Order medicines",
      description: "Essential medicines delivered fast",
      icon: "💊"
    },
    {
      title: "View medical records",
      description: "All your health records in one place",
      icon: "📋"
    },
    {
      title: "Book test",
      description: "Sample pickup at your home",
      icon: "🧪"
    },
    {
      title: "Read health articles",
      description: "Stay informed with latest health tips",
      icon: "📰"
    },
    {
      title: "For health providers",
      description: "Join our network of healthcare providers",
      icon: "🏥"
    }
  ];
// /bottome nav return
  return (
    <section className="bottom-nav">
      {navItems.map((item, index) => (


        <div key={index} className="nav-card">
          <div className="nav-icon">{item.icon}</div>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
        </div>


      ))}
    </section>
  );
}