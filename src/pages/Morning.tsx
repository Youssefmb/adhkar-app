import { Link } from "react-router-dom";
import DhikrCard from "../components/DhikrCard";
import morningAdhkar from "../../public/adhkar_sabah.json";

export default function Morning() {
  return (
    <div className="min-vh-100 position-relative overflow-hidden"
         style={{
           background: "linear-gradient(135deg, #fef7e6 0%, #fff3d6 50%, #fef0d0 100%)",
         }}>
      
      {/* Morning-themed Islamic Pattern Overlay */}
      <div className="position-absolute w-100 h-100 opacity-10"
           style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 10L70 40L40 70L10 40L40 10Z' stroke='%23b4865b' fill='none' stroke-width='1'/%3E%3Ccircle cx='40' cy='40' r='15' stroke='%23b4865b' fill='none' stroke-width='1'/%3E%3C/svg%3E")`,
             backgroundSize: "100px 100px",
             opacity: 0.08
           }}>
      </div>

      {/* Decorative Sun Rays */}
      <div className="position-absolute top-0 start-0 w-100 h-100 overflow-hidden">
        {[...Array(12)].map((_, i) => (
          <div key={i}
               className="position-absolute"
               style={{
                 top: "50%",
                 left: "50%",
                 width: "200%",
                 height: "2px",
                 background: "linear-gradient(90deg, transparent, #ffd966, transparent)",
                 transform: `translate(-50%, -50%) rotate(${i * 30}deg)`,
                 opacity: 0.1,
                 animation: i % 2 === 0 ? "pulse 3s infinite" : "none"
               }}
          />
        ))}
      </div>

      {/* Animated Sun */}
      <div className="position-absolute top-0 end-0 p-5">
        <div style={{
          fontSize: "5rem",
          opacity: 0.15,
          animation: "float 6s ease-in-out infinite",
          transform: "rotate(15deg)"
        }}>
          ☀️
        </div>
      </div>

      {/* Content Container */}
      <div className="container position-relative py-5" style={{ maxWidth: "800px" }}>
        {/* Header Card */}
        <div className="card border-0 shadow-lg mb-5 overflow-hidden"
             style={{
               borderRadius: "30px",
               background: "rgba(255, 255, 255, 0.9)",
               backdropFilter: "blur(10px)",
               border: "2px solid rgba(255, 215, 150, 0.3)"
             }}>
          
          {/* Decorative Header */}
          <div className="position-relative py-4 text-center">
            <div className="position-absolute top-0 start-0 w-100">
              <svg height="20" width="100%" className="position-absolute top-0">
                <defs>
                  <pattern id="morning-pattern" x="0" y="0" width="40" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="10" cy="10" r="3" fill="#ffb347" opacity="0.3"/>
                    <circle cx="30" cy="10" r="3" fill="#ffb347" opacity="0.3"/>
                  </pattern>
                </defs>
                <rect x="0" y="0" width="100%" height="20" fill="url(#morning-pattern)" />
              </svg>
            </div>

            <div className="d-flex align-items-center justify-content-center gap-3">
              <Link to="/" className="btn btn-sm rounded-pill position-absolute start-0 ms-4"
                    style={{
                      background: "rgba(255, 180, 70, 0.2)",
                      color: "#b17e55",
                      border: "1px solid rgba(255, 180, 70, 0.3)"
                    }}>
                <span className="me-1">←</span>
                الرئيسية
              </Link>
              
              <div>
                <h1 className="display-4 fw-bold mb-2" 
                    style={{
                      color: "#b17e55",
                      fontFamily: "'Amiri', serif",
                      textShadow: "2px 2px 4px rgba(255, 180, 70, 0.2)"
                    }}>
                  أذكار الصباح
                </h1>
                <div className="d-flex justify-content-center gap-2">
                  <span className="badge rounded-pill px-3 py-2"
                        style={{
                          background: "linear-gradient(135deg, #ffb347, #ff8c42)",
                          color: "white",
                          fontSize: "0.9rem"
                        }}>
                    <i className="bi bi-sun-fill me-2"></i>
                    {morningAdhkar.content.length} أذكار
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Dhikr Cards Container */}
        <div className="dhikr-list">
          {morningAdhkar.content.map((dhikr, index) => (
            <div key={index} className="mb-4 dhikr-card-wrapper">
              <DhikrCard
                text={dhikr.zekr}
                repeat={dhikr.repeat}
                bless={dhikr.bless}
              />
            </div>
          ))}
        </div>

        {/* Quick Stats */}
        <div className="text-center mt-5">
          <div className="d-inline-flex gap-4 p-3 rounded-pill"
               style={{
                 background: "rgba(255, 255, 255, 0.7)",
                 backdropFilter: "blur(5px)",
                 border: "1px solid rgba(255, 180, 70, 0.2)"
               }}>
            <div>
              <span className="fw-bold" style={{ color: "#b17e55" }}>
                {morningAdhkar.content.reduce((acc, curr) => acc + curr.repeat, 0)}
              </span>
              <span className="text-muted me-2">إجمالي التسبيحات</span>
            </div>
            <div className="vr" />
            <div>
              <span className="fw-bold" style={{ color: "#b17e55" }}>
                {morningAdhkar.content.filter(d => d.bless).length}
              </span>
              <span className="text-muted me-2">أذكار مع الفضل</span>
            </div>
          </div>
        </div>
      </div>

      {/* Add animations */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(15deg); }
          50% { transform: translateY(-20px) rotate(15deg); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.05; }
          50% { opacity: 0.15; }
        }

        .dhikr-card-wrapper {
          animation: slideUp 0.5s ease-out;
          animation-fill-mode: both;
        }

        .dhikr-card-wrapper:nth-child(1) { animation-delay: 0.1s; }
        .dhikr-card-wrapper:nth-child(2) { animation-delay: 0.2s; }
        .dhikr-card-wrapper:nth-child(3) { animation-delay: 0.3s; }
        .dhikr-card-wrapper:nth-child(4) { animation-delay: 0.4s; }
        .dhikr-card-wrapper:nth-child(5) { animation-delay: 0.5s; }
        .dhikr-card-wrapper:nth-child(6) { animation-delay: 0.6s; }
        .dhikr-card-wrapper:nth-child(7) { animation-delay: 0.7s; }
        .dhikr-card-wrapper:nth-child(8) { animation-delay: 0.8s; }
        .dhikr-card-wrapper:nth-child(9) { animation-delay: 0.9s; }
        .dhikr-card-wrapper:nth-child(10) { animation-delay: 1s; }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}