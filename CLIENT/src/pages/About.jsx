import "./About.css";
import { siteContent } from "../data/trikayaContent";

const About = () => {
  const { programSummary, approach, founders } = siteContent;

  return (
    <div className="about-page animate-fade-in">
      <section className="page-header">
        <div className="container text-center">
          <h1>About Trikaya Yoga</h1>
          <p>Integrating Yogic Wisdom with Medical Science</p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container story-container">
          <div className="story-content">
            <h2>Our Story</h2>
            <p>{programSummary.description}</p>
            <p>
              Our philosophy is that yoga is not merely an exercise routine but
              a holistic way of life. We build programs around the three pillars
              of existence—body, mind, and soul—so students and adults can
              develop lifelong healthy habits.
            </p>
          </div>
          <div className="story-image">
            <img
              src="/pdf-images/img_p8_1.png"
              alt="Trikaya Yoga session"
              className="rounded-image shadow"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header text-center">
            <h2>{approach.title}</h2>
            <p>{approach.description}</p>
          </div>

          <div className="approach-grid">
            {approach.points.map((point) => (
              <div key={point} className="card approach-card">
                <p>{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header text-center">
            <h2>Meet the Founders</h2>
            <p>The visionaries behind Trikaya Yoga</p>
          </div>

          <div className="founders-grid">
            {founders.map((founder) => (
              <div key={founder.name} className="card founder-card">
                <div className="founder-image-wrapper">
                  <img
                    src={founder.image}
                    alt={founder.name}
                    className="founder-image"
                  />
                </div>
                <div className="founder-info">
                  <h3>{founder.name}</h3>
                  <span className="founder-role">{founder.role}</span>
                  <p>{founder.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
