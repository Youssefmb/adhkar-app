import { Link } from "react-router-dom";
import DhikrCard from "../components/DhikrCard";
import morningAdhkar from "../../public/adhkar_sabah.json";
import { useEffect, useState } from "react";

export default function Morning() {

  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
      // Scroll to top when category changes
      window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
      const handleScroll = () => {
          // Show button when user scrolls more than 150px
          setShowBackToTop(window.scrollY > 150);
      };

      window.addEventListener('scroll', handleScroll);
      
      // Cleanup
      return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
      window.scrollTo({
          top: 0,
          behavior: 'smooth'
      });
  };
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

       {/* Back to Top Button */}
       {showBackToTop && (
                <button
                    onClick={scrollToTop}
                    className="btn position-fixed rounded-circle shadow-lg d-flex align-items-center justify-content-center"
                    style={{
                        bottom: "30px",
                        right: "30px",
                        width: "50px",
                        height: "50px",
                        background: 'white',
                        color: "Black",
                        border: "none",
                        cursor: "pointer",
                        zIndex: 1000,
                        animation: "fadeInUp 0.3s ease-out",
                        transition: "transform 0.3s ease",
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.1)";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                    }}
                    aria-label="العودة إلى الأعلى"
                >
                    <svg width="24" height="24" viewBox="0 0 16 16" fill="currentColor">
                        <path d="M8 12a.5.5 0 0 0 .5-.5V5.707l2.146 2.147a.5.5 0 0 0 .708-.708l-3-3a.5.5 0 0 0-.708 0l-3 3a.5.5 0 1 0 .708.708L7.5 5.707V11.5a.5.5 0 0 0 .5.5z"/>
                    </svg>
                 </button>
            )}


      {/* Animated Sun */}
      <div className="position-absolute top-0 end-0 p-5">
        <div style={{
          fontSize: "5rem",
          opacity: 0.15,
          animation: "float 6s ease-in-out infinite",
          transform: "rotate(15deg)",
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

            <div className="d-flex align-items-center justify-content-center gap-3">
              <Link to="/" className="btn btn-sm rounded-pill position-absolute end-0 mx-3"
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