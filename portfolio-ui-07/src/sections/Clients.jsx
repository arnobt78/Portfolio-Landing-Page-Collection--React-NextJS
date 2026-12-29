const principles = [
  { title: 'Responsive by design', description: 'Layouts that adapt across screens and make content easy to explore.' },
  { title: 'Thoughtful interaction', description: 'Motion and feedback that help bring an interface to life.' },
  { title: 'Clear implementation', description: 'Reusable components and maintainable patterns for evolving projects.' },
  { title: 'Attention to detail', description: 'Careful typography, spacing, and visual hierarchy throughout the experience.' },
];

const Clients = () => (
  <section className="c-space my-20">
    <h3 data-reveal className="head-text">What I Focus On</h3>
    <div className="client-container">
      {principles.map((item, index) => (
        <div key={item.title} data-reveal data-reveal-index={index} className="client-review">
          <h4 className="text-white text-xl font-semibold">{item.title}</h4>
          <p className="text-white-800 font-light mt-3">{item.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Clients;
