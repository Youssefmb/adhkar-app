import { Link } from "react-router-dom";
import DhikrCard from "../components/DhikrCard";
import eveningDhekr from "../../public/adhkar_massa.json";
import { useEffect, useState } from "react";

export default function Evening() {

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
                 background: "linear-gradient(135deg, #0b1e33 0%, #1a2f4a 50%, #2d3f5e 100%)",
             }}>
            
            {/* Night Sky with Stars Pattern */}
            <div className="position-absolute w-100 h-100"
                 style={{
                     backgroundImage: `radial-gradient(circle at 10px 10px, rgba(255, 255, 255, 0.8) 1px, transparent 1px)`,
                     backgroundSize: "50px 50px",
                     opacity: 0.15,
                     animation: "twinkle 4s ease-in-out infinite"
                 }}>
            </div>

            {/* Floating Stars Animation */}
            {[...Array(20)].map((_, i) => (
                <div key={i}
                     className="position-absolute rounded-circle"
                     style={{
                         top: `${Math.random() * 100}%`,
                         left: `${Math.random() * 100}%`,
                         width: `${Math.random() * 3 + 1}px`,
                         height: `${Math.random() * 3 + 1}px`,
                         background: "white",
                         opacity: Math.random() * 0.7 + 0.3,
                         animation: `twinkleStar ${Math.random() * 3 + 2}s ease-in-out infinite`,
                         animationDelay: `${Math.random() * 3}s`
                     }}
                />
            ))}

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


            {/* Crescent Moon */}
            <div className="position-absolute top-0 start-0 p-5">
                <div style={{
                    fontSize: "6rem",
                    opacity: 0.2,
                    color: "#f0f0f0",
                    filter: "drop-shadow(0 0 20px rgba(255, 255, 255, 0.3))",
                    animation: "moonGlow 4s ease-in-out infinite"
                }}>
                    🌙
                </div>
            </div>

            {/* Decorative Cloud/Mist Effect */}
            <div className="position-absolute bottom-0 w-100 h-25"
                 style={{
                     background: "linear-gradient(transparent, rgba(255, 255, 255, 0.05))",
                     backdropFilter: "blur(1px)"
                 }}>
            </div>

            {/* Content Container */}
            <div className="container position-relative py-5" style={{ maxWidth: "800px" }}>
                {/* Header Card */}
                <div className="card border-0 shadow-lg mb-5 overflow-hidden"
                     style={{
                         borderRadius: "30px",
                         background: "rgba(15, 25, 45, 0.9)",
                         backdropFilter: "blur(10px)",
                         border: "2px solid rgba(100, 150, 200, 0.3)",
                         boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)"
                     }}>
                    
                    {/* Decorative Night Header */}
                    <div className="position-relative py-4 text-center">
                        {/* Star Pattern Header */}
                        <div className="position-absolute top-0 start-0 w-100">
                            <svg height="30" width="100%" className="position-absolute top-0">
                                <defs>
                                    <pattern id="night-pattern" x="0" y="0" width="60" height="30" patternUnits="userSpaceOnUse">
                                        <circle cx="10" cy="10" r="2" fill="#87CEEB" opacity="0.4"/>
                                        <circle cx="30" cy="20" r="2" fill="#87CEEB" opacity="0.4"/>
                                        <circle cx="50" cy="5" r="2" fill="#87CEEB" opacity="0.4"/>
                                    </pattern>
                                </defs>
                                <rect x="0" y="0" width="100%" height="30" fill="url(#night-pattern)" />
                            </svg>
                        </div>

                        {/* Navigation and Title */}
                        <div className="d-flex align-items-center justify-content-center gap-3 px-4">
                            <Link to="/" 
                                  className="btn btn-sm rounded-pill position-absolute end-0 mx-4 d-flex align-items-center gap-2"
                                  style={{
                                      background: "rgba(135, 206, 235, 0.15)",
                                      color: "#87CEEB",
                                      border: "1px solid rgba(135, 206, 235, 0.3)",
                                      backdropFilter: "blur(5px)"
                                  }}>
                                <span className="me-1">←</span>
                                الرئيسية
                            </Link>
                            
                            <div>
                                <h1 className="display-4 fw-bold mb-2" 
                                    style={{
                                        color: "#87CEEB",
                                        fontFamily: "'Amiri', serif",
                                        textShadow: "0 0 10px rgba(135, 206, 235, 0.3)"
                                    }}>
                                    أذكار المساء
                                </h1>
                                
                                {/* Decorative Moon and Stars */}
                                <div className="d-flex justify-content-center align-items-center gap-2 mb-2">
                                    <span style={{ color: "#87CEEB", fontSize: "1.2rem" }}>✦</span>
                                    <span style={{ color: "#87CEEB", fontSize: "1.5rem" }}>🌙</span>
                                    <span style={{ color: "#87CEEB", fontSize: "1.2rem" }}>✦</span>
                                </div>
                                
                                <div className="d-flex justify-content-center gap-2">
                                    <span className="badge rounded-pill px-3 py-2"
                                          style={{
                                              background: "linear-gradient(135deg, #2c3e6e, #1a2f4a)",
                                              color: "#87CEEB",
                                              border: "1px solid rgba(135, 206, 235, 0.3)",
                                              fontSize: "0.9rem"
                                          }}>
                                        <i className="bi bi-moon-stars-fill me-2"></i>
                                        {eveningDhekr.content.length} أذكار
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Time Indicator */}
                        <div className="mt-3">
                            <span className="badge rounded-pill px-4 py-2"
                                  style={{
                                      background: "rgba(135, 206, 235, 0.1)",
                                      color: "#a0d0ff",
                                      border: "1px solid rgba(135, 206, 235, 0.2)",
                                      fontSize: "0.9rem"
                                  }}>
                                <i className="bi bi-clock-fill me-2"></i>
                                من المغرب إلى العشاء
                            </span>
                        </div>
                    </div>
                </div>

                {/* Dhikr Cards Container */}
                <div className="dhikr-list">
                    {eveningDhekr.content.map((dhikr, index) => (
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

            {/* Animations */}
            <style>{`
                @keyframes twinkle {
                    0%, 100% { opacity: 0.15; }
                    50% { opacity: 0.25; }
                }

                @keyframes twinkleStar {
                    0%, 100% { opacity: 0.3; transform: scale(1); }
                    50% { opacity: 1; transform: scale(1.2); }
                }

                @keyframes moonGlow {
                    0%, 100% { filter: drop-shadow(0 0 20px rgba(255, 255, 255, 0.3)); }
                    50% { filter: drop-shadow(0 0 30px rgba(135, 206, 235, 0.5)); }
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
                .dhikr-card-wrapper:nth-child(11) { animation-delay: 1.1s; }
                .dhikr-card-wrapper:nth-child(12) { animation-delay: 1.2s; }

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