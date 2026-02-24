import { Link } from "react-router-dom";
import DhikrCard from "../components/DhikrCard";
import afterPrayerAdhkar from "../../public/adhkar_salat.json";
import { useEffect, useState } from "react";

export default function AfterPrayer() {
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
                 background: "linear-gradient(135deg, #2c1810 0%, #4a2c1e 50%, #6b4a30 100%)",
             }}>
            
            {/* Mosque Silhouette Pattern */}
            <div className="position-absolute w-100 h-100"
                 style={{
                     backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 80 L40 40 L60 40 L80 80' stroke='%23d4a373' fill='none' stroke-width='2' opacity='0.1'/%3E%3Ccircle cx='50' cy='30' r='10' stroke='%23d4a373' fill='none' stroke-width='2' opacity='0.1'/%3E%3Crect x='30' y='60' width='40' height='20' stroke='%23d4a373' fill='none' stroke-width='2' opacity='0.1'/%3E%3C/svg%3E")`,
                     backgroundSize: "150px 150px",
                     opacity: 0.3
                 }}>
            </div>

            {/* Decorative Arch Elements */}
            <div className="position-absolute top-0 w-100 d-flex justify-content-around p-4">
                {[...Array(5)].map((_, i) => (
                    <div key={i}
                         className="position-relative"
                         style={{
                             width: "60px",
                             height: "100px",
                             borderTop: "3px solid rgba(212, 163, 115, 0.2)",
                             borderLeft: "3px solid rgba(212, 163, 115, 0.2)",
                             borderRight: "3px solid rgba(212, 163, 115, 0.2)",
                             borderRadius: "50% 50% 0 0"
                         }}>
                        <div className="position-absolute bottom-0 start-50 translate-middle-x"
                             style={{
                                 width: "10px",
                                 height: "20px",
                                 background: "rgba(212, 163, 115, 0.2)",
                                 borderRadius: "5px"
                             }} />
                    </div>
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


            {/* Decorative Lanterns */}
            <div className="position-absolute top-0 end-0 p-5">
                <div style={{
                    fontSize: "4rem",
                    opacity: 0.15,
                    transform: "rotate(-10deg)",
                    filter: "drop-shadow(0 0 10px #d4a373)",
                    animation: "lanternGlow 4s ease-in-out infinite"
                }}>
                    🕌
                </div>
            </div>

            <div className="position-absolute bottom-0 start-0 p-5">
                <div style={{
                    fontSize: "4rem",
                    opacity: 0.15,
                    transform: "rotate(10deg)",
                    filter: "drop-shadow(0 0 10px #d4a373)",
                    animation: "lanternGlow 4s ease-in-out infinite 2s"
                }}>
                    🕋
                </div>
            </div>

            {/* Prayer Beads Decoration */}
            <div className="position-absolute top-50 start-0 translate-middle-y">
                <div className="d-flex flex-column gap-1 p-3"
                     style={{
                         background: "rgba(212, 163, 115, 0.1)",
                         borderRadius: "0 30px 30px 0"
                     }}>
                    {[...Array(33)].map((_, i) => (
                        <div key={i}
                             className="rounded-circle"
                             style={{
                                 width: i % 11 === 0 ? "12px" : "6px",
                                 height: i % 11 === 0 ? "12px" : "6px",
                                 background: i % 11 === 0 ? "#d4a373" : "rgba(212, 163, 115, 0.3)",
                                 marginLeft: i % 11 === 0 ? "-3px" : "0"
                             }}
                        />
                    ))}
                </div>
            </div>



            {/* Content Container */}
            <div className="container position-relative py-5" style={{ maxWidth: "800px" }}>
                {/* Header Card */}
                <div className="card border-0 shadow-lg mb-5 overflow-hidden"
                     style={{
                         borderRadius: "30px",
                         background: "rgba(44, 24, 16, 0.95)",
                         backdropFilter: "blur(10px)",
                         border: "2px solid rgba(212, 163, 115, 0.3)",
                         boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)"
                     }}>
                    
                    {/* Decorative Prayer Header */}
                    <div className="position-relative py-4 text-center">
                        {/* Islamic Pattern Border */}
                        <div className="position-absolute top-0 start-0 w-100">
                            <svg height="40" width="100%" className="position-absolute top-0">
                                <defs>
                                    <pattern id="prayer-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                                        <path d="M20 5 L35 20 L20 35 L5 20 L20 5Z" 
                                              stroke="#d4a373" 
                                              fill="none" 
                                              strokeWidth="1" 
                                              opacity="0.2"/>
                                    </pattern>
                                </defs>
                                <rect x="0" y="0" width="100%" height="40" fill="url(#prayer-pattern)" />
                            </svg>
                        </div>

                        {/* Navigation and Title */}
                        <div className="d-flex align-items-center justify-content-center gap-3 px-4">
                            <Link to="/" 
                                  className="btn btn-sm rounded-pill position-absolute end-0 mx-4 d-flex align-items-center gap-2"
                                  style={{
                                      background: "rgba(212, 163, 115, 0.15)",
                                      color: "#d4a373",
                                      border: "1px solid rgba(212, 163, 115, 0.3)",
                                      backdropFilter: "blur(5px)"
                                  }}>
                                <span className="me-1">←</span>
                                الرئيسية
                            </Link>
                            
                            <div>
                                <h1 className="display-4 fw-bold mb-2" 
                                    style={{
                                        color: "#d4a373",
                                        fontFamily: "'Amiri', serif",
                                        textShadow: "0 0 15px rgba(212, 163, 115, 0.3)"
                                    }}>
                                    أذكار بعد الصلاة
                                </h1>
                                
                                {/* Decorative Prayer Hands */}
                                <div className="d-flex justify-content-center align-items-center gap-3 mb-2">
                                    <span style={{ color: "#d4a373", fontSize: "1.5rem" }}>🤲</span>
                                    <span className="px-3 py-1 rounded-pill"
                                          style={{
                                              background: "rgba(212, 163, 115, 0.1)",
                                              color: "#e6c9a8",
                                              fontSize: "0.9rem",
                                              border: "1px solid rgba(212, 163, 115, 0.2)"
                                          }}>
                                        سبحان الله • الحمد لله • الله أكبر
                                    </span>
                                    <span style={{ color: "#d4a373", fontSize: "1.5rem" }}>🤲</span>
                                </div>
                                
                                <div className="d-flex justify-content-center gap-2">
                                    <span className="badge rounded-pill px-3 py-2"
                                          style={{
                                              background: "linear-gradient(135deg, #4a2c1e, #2c1810)",
                                              color: "#d4a373",
                                              border: "1px solid rgba(212, 163, 115, 0.3)",
                                              fontSize: "0.9rem"
                                          }}>
                                        <i className="bi bi-house-heart-fill me-2"></i>
                                        {afterPrayerAdhkar.content.length} أذكار
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Prayer Times Note */}
                        <div className="mt-3">
                            <span className="badge rounded-pill px-4 py-2"
                                  style={{
                                      background: "rgba(212, 163, 115, 0.1)",
                                      color: "#e6c9a8",
                                      border: "1px solid rgba(212, 163, 115, 0.2)",
                                      fontSize: "0.9rem"
                                  }}>
                                <i className="bi bi-sunset-fill me-2"></i>
                                بعد كل صلاة مكتوبة
                            </span>
                        </div>
                    </div>
                </div>

                {/* Dhikr Cards Container */}
                <div className="dhikr-list">
                    {afterPrayerAdhkar.content.map((dhikr, index) => (
                        <div key={index} className="mb-4 dhikr-card-wrapper">
                            <DhikrCard
                                text={dhikr.zekr}
                                repeat={dhikr.repeat}
                                bless={dhikr.bless}
                            />
                        </div>
                    ))}
                </div>


                {/* Prayer Dua Footer */}
                <div className="text-center mt-4">
                    <div className="p-3 rounded-4"
                         style={{
                             background: "rgba(212, 163, 115, 0.1)",
                             border: "1px solid rgba(212, 163, 115, 0.2)"
                         }}>
                        <p className="mb-1" style={{ color: "#e6c9a8", fontSize: "1.1rem" }}>
                            اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ
                        </p>
                        <p className="small text-white-50 mt-2">دعاء بعد السلام من الصلاة</p>
                    </div>
                </div>

                {/* Tasbih Counter Reminder */}
                <div className="d-flex justify-content-center gap-3 mt-4">
                    {['الله أكبر', 'الحمد لله', 'سبحان الله'].map((text, i) => (
                        <div key={i}
                             className="text-center px-3 py-2 rounded-3"
                             style={{
                                 background: "rgba(212, 163, 115, 0.1)",
                                 border: "1px solid rgba(212, 163, 115, 0.2)",
                                 minWidth: "100px"
                             }}>
                            <div className="fw-bold" style={{ color: "#d4a373", fontSize: "1.2rem" }}>
                                33
                            </div>
                            <div className="small" style={{ color: "#e6c9a8" }}>
                                {text}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Animations */}
            <style>{`
                @keyframes lanternGlow {
                    0%, 100% { 
                        opacity: 0.15;
                        filter: drop-shadow(0 0 10px #d4a373);
                    }
                    50% { 
                        opacity: 0.25;
                        filter: drop-shadow(0 0 20px #e6c9a8);
                    }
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