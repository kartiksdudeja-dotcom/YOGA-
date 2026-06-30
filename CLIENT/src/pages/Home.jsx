import {
  ArrowRight,
  CheckCircle2,
  Brain,
  Activity,
  HeartPulse,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Home.css";
import { siteContent } from "../data/trikayaContent";

const Home = () => {
  const { hero, stats, programSummary, schoolPrograms } = siteContent;

  return (
    <div className="home-page animate-fade-in">
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-content">
            <h1 className="hero-title">{hero.title}</h1>
            <p className="hero-subtitle">{hero.subtitle}</p>
            <div className="hero-actions">
              <Link to="/appointments" className="btn btn-primary btn-large">
                {hero.buttonPrimary} <ArrowRight size={20} />
              </Link>
              <Link to="/about" className="btn btn-outline btn-large">
                {hero.buttonSecondary}
              </Link>
            </div>

            <div className="hero-stats">
              {stats.map((item) => (
                <div key={item.label} className="stat-item">
                  <span className="stat-number">{item.value}</span>
                  <span className="stat-label">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-image-wrapper">
            <img src={hero.image} alt="Yoga program" className="hero-image" />
            <div className="hero-floating-badge glass">
              <CheckCircle2 className="text-success" size={24} />
              <div>
                <strong>{hero.badgeTitle}</strong>
                <span>{hero.badgeSubtitle}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="section-header text-center">
            <h2>{programSummary.title}</h2>
            <p>{programSummary.description}</p>
          </div>

          <div className="grid-cards">
            <div className="card service-card">
              <div className="service-icon-wrapper">
                <Brain size={32} />
              </div>
              <h3>Mental Clarity</h3>
              <p>
                Mindfulness, breathing and meditation reduce stress, increase
                focus, and nurture emotional balance.
              </p>
            </div>
            <div className="card service-card">
              <div className="service-icon-wrapper">
                <HeartPulse size={32} />
              </div>
              <h3>Holistic Wellness</h3>
              <p>
                Yoga, breath work and mindful movement together support body,
                mind, and soul.
              </p>
            </div>
            <div className="card service-card">
              <div className="service-icon-wrapper">
                <Activity size={32} />
              </div>
              <h3>Physical Strength</h3>
              <p>
                Designed to improve strength, flexibility, balance and long-term
                healthy routines.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header text-center">
            <h2>Our Impact in Schools & Colleges</h2>
            <p>
              We are committed to nurturing a healthier, balanced generation by
              integrating yoga into schools.
            </p>
          </div>

          <div
            className="grid-cards"
            style={{
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            }}
          >
            {schoolPrograms.map((program) => (
              <div key={program.name} className="card service-card">
                <h3>{program.name}</h3>
                <p>{program.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container text-center">
          <h2>Start Your Healing Journey Today</h2>
          <p>
            Schedule a personalized consultation and let us design a yoga
            program tailored just for you.
          </p>
          <Link to="/appointments" className="btn btn-primary btn-large mt-lg">
            Book Your Session Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
