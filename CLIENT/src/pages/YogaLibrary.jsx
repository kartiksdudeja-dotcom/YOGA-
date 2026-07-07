import { useEffect, useState } from "react";
import axios from "axios";
import { Search, PlayCircle } from "lucide-react";
import "./YogaLibrary.css";

const YogaLibrary = () => {
  const [poses, setPoses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const apiBase =
    import.meta.env.VITE_API_URL ||
    (import.meta.env.PROD
      ? "https://yoga-1-ljfd.onrender.com/api/v1"
      : "http://localhost:5000/api/v1");

  useEffect(() => {
    const loadPoses = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${apiBase}/yoga`);
        setPoses(response.data?.data || []);
      } catch (err) {
        setError("Unable to load yoga library. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    loadPoses();
  }, [apiBase]);

  const filteredPoses = poses.filter((pose) => {
    const query = searchTerm.toLowerCase();
    return [pose.name, pose.englishName, pose.poseType, pose.difficulty]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(query));
  });

  const handleWatch = (pose) => {
    const link = pose.youtubeLinks?.[0] || pose.youtubeLink || "";
    if (!link) return;
    window.open(link, "_blank");
  };

  return (
    <div className="yoga-library-page animate-fade-in">
      <section className="page-header">
        <div className="container text-center">
          <h1>Yoga Library</h1>
          <p>Explore asanas and breathing techniques for holistic health</p>
        </div>
      </section>

      <section className="section bg-light">
        <div className="container">
          <div className="search-bar-container">
            <div
              className="input-with-icon"
              style={{ maxWidth: "600px", margin: "0 auto" }}
            >
              <Search size={20} className="input-icon" />
              <input
                type="text"
                className="form-input"
                placeholder="Search by pose name, type, or difficulty..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  paddingLeft: "45px",
                  padding: "1rem 1rem 1rem 45px",
                  borderRadius: "50px",
                }}
              />
            </div>
          </div>

          {loading ? (
            <div className="no-results text-center">Loading poses...</div>
          ) : error ? (
            <div className="no-results text-center">{error}</div>
          ) : filteredPoses.length === 0 ? (
            <div className="no-results text-center">
              <h3>No poses found for "{searchTerm}"</h3>
              <p>Try adjusting your search criteria.</p>
            </div>
          ) : (
            <div className="library-grid mt-2xl">
              {filteredPoses.map((pose) => (
                <div key={pose._id} className="card library-card">
                  <div className="library-image-wrapper">
                    <img
                      src={
                        pose.coverImage || pose.image || "/pdf-images/pose1.jpg"
                      }
                      alt={pose.name || "Yoga pose"}
                      className="library-image"
                    />
                    <div className="library-category">
                      {pose.poseType || pose.difficulty || "Yoga"}
                    </div>
                  </div>
                  <div className="library-content">
                    <div className="library-title-row">
                      <h3>{pose.name || pose.englishName || "Yoga Pose"}</h3>
                      {pose.difficulty && (
                        <span
                          className={`level-badge level-${pose.difficulty.toLowerCase()}`}
                        >
                          {pose.difficulty}
                        </span>
                      )}
                    </div>
                    {pose.englishName && (
                      <span className="english-name">{pose.englishName}</span>
                    )}
                    <p className="pose-benefit">
                      {pose.benefits?.[0] ||
                        pose.description ||
                        "Practice this pose with care."}
                    </p>
                    <button
                      type="button"
                      className="btn btn-outline btn-full"
                      onClick={() => handleWatch(pose)}
                      disabled={!pose.youtubeLinks?.[0] && !pose.youtubeLink}
                    >
                      <PlayCircle size={18} /> Watch Tutorial
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default YogaLibrary;
