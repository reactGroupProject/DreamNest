// React Router navigation
import { useNavigate } from "react-router-dom";


// ========================================
// DREAMNEST STUDIO PAGE
// ========================================
function Studio() {

  // Create navigation function
  const navigate = useNavigate();

  return (

    <div className="studio-page">

      {/* ========================================
          STUDIO HEADER
      ======================================== */}
      <div className="studio-header">

        {/* Back to homepage */}
        <button
          className="back-button"
          onClick={() => navigate("/")}
        >
          ← DreamNest
        </button>

        <div>
          <h1>DreamNest Studio</h1>

          <p>
            Start designing your dream home.
          </p>
        </div>

      </div>


      {/* ========================================
          STUDIO MAIN AREA
      ======================================== */}
      <div className="studio-grid">


        {/* ========================================
            LEFT TOOL PANEL
        ======================================== */}
        <div className="tool-panel">

          <h2>Furniture</h2>

          {/* Furniture options */}
          <button>🛋 Sofa</button>

          <button>🛏 Bed</button>

          <button>🚪 Door</button>

          <button>🪟 Window</button>

          <button>🍳 Kitchen</button>

        </div>


        {/* ========================================
            RIGHT FLOOR PLAN
        ======================================== */}
        <div className="floor-plan">

          <h2>Floor Plan</h2>

          {/* Grid for designing the house */}
          <div className="grid">

            {/* Example room */}
            <div className="room">
              Living Room
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Studio;