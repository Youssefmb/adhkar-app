import { Link } from "react-router-dom";
import adhkarData from "../../public/adhkar.json";
import { useEffect, useState } from "react";

export default function Categories() {
    // Calculate total adhkar and benefits
    const totalAdhkar = adhkarData.reduce((acc, cat) => acc + cat.array.length, 0);
    // Category icons mapping
    const categoryIcons: { [key: string]: string } = {
        "أذكار الصباح": "🌅",
        "أذكار المساء": "🌙",
        "أذكار بعد الصلاة": "🕌",
        "أذكار النوم": "😴",
        "أذكار الاستيقاظ": "☀️",
        "أذكار الأكل": "🍽️",
        "أذكار الخلاء": "🚪",
        "أذكار الوضوء": "💧",
        "أذكار المسجد": "🕋",
        "أذكار السفر": "✈️",
        "أذكار المطر": "☔",
        "أذكار الريح": "🌪️",
        "أذكار الفزع": "🤲",
        "أذكار الكرب": "💭"
    };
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
                 background: "linear-gradient(135deg, #1e3c2c 0%, #2d5a3c 50%, #3e7a4e 100%)",
             }}>
            
            {/* Islamic Geometric Pattern Overlay */}
            <div className="position-absolute w-100 h-100"
                 style={{
                     backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M40 10L70 40L40 70L10 40L40 10Z' stroke='%23e6d5a8' fill='none' stroke-width='1'/%3E%3Ccircle cx='40' cy='40' r='15' stroke='%23e6d5a8' fill='none' stroke-width='1'/%3E%3C/svg%3E")`,
                     backgroundSize: "100px 100px",
                     opacity: 0.1
                 }}>
            </div>

            {/* Decorative Calligraphy Pattern */}
            <div className="position-absolute w-100 h-100"
                 style={{
                     backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 50px, rgba(230, 213, 168, 0.05) 50px, rgba(230, 213, 168, 0.05) 100px)`,
                     opacity: 0.3
                 }}>
            </div>

            {/* Floating Arabic Letters */}
            {['ا', 'ل', 'ذ', 'ك', 'ر'].map((letter, i) => (
                <div key={i}
                     className="position-absolute"
                     style={{
                         top: `${15 + i * 10}%`,
                         left: `${5 + i * 15}%`,
                         fontSize: "4rem",
                         color: "#e6d5a8",
                         opacity: 0.1,
                         transform: `rotate(${i * 15}deg)`,
                         fontFamily: "'Amiri', serif",
                         animation: `float${i} 6s ease-in-out infinite`
                     }}>
                    {letter}
                </div>
            ))}

            {/* Decorative Mosque Silhouettes */}
            <div className="position-absolute bottom-0 w-100 d-flex justify-content-around p-4">
                {[...Array(6)].map((_, i) => (
                    <div key={i} style={{ opacity: 0.1 }}>
                        <svg height="60" width="40">
                            <circle cx="20" cy="20" r="15" stroke="#e6d5a8" fill="none" strokeWidth="2"/>
                            <rect x="10" y="30" width="20" height="30" stroke="#e6d5a8" fill="none" strokeWidth="2"/>
                        </svg>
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


            {/* Main Content */}
            <div className="container position-relative py-5" style={{ maxWidth: "1200px" }}>
                {/* Header Card */}
                <div className="card border-0 shadow-lg mb-5 overflow-hidden"
                     style={{
                         borderRadius: "40px",
                         background: "rgba(30, 60, 44, 0.95)",
                         backdropFilter: "blur(10px)",
                         border: "2px solid rgba(230, 213, 168, 0.3)",
                         boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)"
                     }}>
                    
                    {/* Decorative Header */}
                    <div className="position-relative py-5 text-center">
                        {/* Top Border Pattern */}
                        <div className="position-absolute top-0 start-0 w-100">
                            <svg height="40" width="100%" className="position-absolute top-0">
                                <defs>
                                    <pattern id="categories-pattern" x="0" y="0" width="60" height="40" patternUnits="userSpaceOnUse">
                                        <path d="M30 5 L55 20 L30 35 L5 20 L30 5Z" 
                                              stroke="#e6d5a8" 
                                              fill="none" 
                                              strokeWidth="1.5" 
                                              opacity="0.2"/>
                                    </pattern>
                                </defs>
                                <rect x="0" y="0" width="100%" height="40" fill="url(#categories-pattern)" />
                            </svg>
                        </div>
                        <div className="position-relative">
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
                            <h1 className="display-3 fw-bold mb-3" 
                                style={{
                                    color: "#e6d5a8",
                                    fontFamily: "'Amiri', serif",
                                    textShadow: "0 0 20px rgba(230, 213, 168, 0.3)"
                                }}>
                                الأذكار
                            </h1>
                            
                            <div className="d-flex justify-content-center align-items-center gap-3 mb-3">
                                <span style={{ color: "#e6d5a8", fontSize: "2rem" }}>🕊️</span>
                                <span className="px-4 py-2 rounded-pill"
                                      style={{
                                          background: "rgba(230, 213, 168, 0.1)",
                                          color: "#f0e6c5",
                                          fontSize: "1.1rem",
                                          border: "1px solid rgba(230, 213, 168, 0.2)"
                                      }}>
                                    {totalAdhkar} ذكر
                                </span>
                                <span style={{ color: "#e6d5a8", fontSize: "2rem" }}>🕊️</span>
                            </div>

                            <p className="lead" style={{ color: "rgba(230, 213, 168, 0.8)" }}>
                                "(191)الَّذِينَ يَذْكُرُونَ اللَّهَ قِيَامًا وَقُعُودًا وَعَلَىٰ جُنُوبِهِمْ وَيَتَفَكَّرُونَ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ "
                            </p>
                        </div>

                        {/* Bottom Border Pattern */}
                        <div className="position-absolute bottom-0 start-0 w-100"
                             style={{
                                 height: "2px",
                                 background: "linear-gradient(90deg, transparent, #e6d5a8, transparent)"
                             }} />
                    </div>
                </div>

                {/* Categories Grid */}
                <div className="row g-4">
                    {adhkarData.map((cat) => {
                        const icon = categoryIcons[cat.category] || "📖";
                        const categoryCount = cat.array.length;
                        const benefitsCount = cat.array.filter((item: any) => item.bless).length;
                        
                        return (
                            <div key={cat.id} className="col-lg-4 col-md-6">
                                <Link to={`/adhkar/${cat.id}`} className="text-decoration-none">
                                    <div className="card h-100 border-0 category-card"
                                         style={{
                                             borderRadius: "30px",
                                             background: "rgba(255, 255, 255, 0.1)",
                                             backdropFilter: "blur(10px)",
                                             border: "1px solid rgba(230, 213, 168, 0.2)",
                                             transition: "all 0.3s ease",
                                             cursor: "pointer"
                                         }}
                                         onMouseEnter={(e) => {
                                             e.currentTarget.style.transform = "translateY(-10px)";
                                             e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
                                             e.currentTarget.style.borderColor = "rgba(230, 213, 168, 0.4)";
                                             e.currentTarget.style.boxShadow = "0 20px 30px -10px rgba(0, 0, 0, 0.4)";
                                         }}
                                         onMouseLeave={(e) => {
                                             e.currentTarget.style.transform = "translateY(0)";
                                             e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                                             e.currentTarget.style.borderColor = "rgba(230, 213, 168, 0.2)";
                                             e.currentTarget.style.boxShadow = "none";
                                         }}>
                                        
                                        <div className="card-body p-4 text-center">
                                            {/* Icon Circle */}
                                            <div className="position-relative mx-auto mb-4 d-flex align-items-center justify-content-center"
                                                 style={{
                                                     width: "80px",
                                                     height: "80px",
                                                     background: "rgba(230, 213, 168, 0.15)",
                                                     borderRadius: "50%",
                                                     border: "2px solid rgba(230, 213, 168, 0.3)"
                                                 }}>
                                                <span style={{ fontSize: "2.5rem" }}>{icon}</span>
                                            </div>

                                            {/* Category Name */}
                                            <h3 className="h4 fw-bold mb-3" 
                                                style={{ 
                                                    color: "#e6d5a8",
                                                    fontFamily: "'Amiri', serif"
                                                }}>
                                                {cat.category}
                                            </h3>

                                            {/* Stats */}
                                            <div className="d-flex justify-content-center gap-3 mb-3">
                                                <span className="badge rounded-pill px-3 py-2"
                                                      style={{
                                                          background: "rgba(230, 213, 168, 0.1)",
                                                          color: "#f0e6c5",
                                                          border: "1px solid rgba(230, 213, 168, 0.2)"
                                                      }}>
                                                    <i className="bi bi-book me-1"></i>
                                                    {categoryCount}
                                                </span>
                                                {benefitsCount > 0 && (
                                                    <span className="badge rounded-pill px-3 py-2"
                                                          style={{
                                                              background: "rgba(230, 213, 168, 0.1)",
                                                              color: "#f0e6c5",
                                                              border: "1px solid rgba(230, 213, 168, 0.2)"
                                                          }}>
                                                        <i className="bi bi-star-fill me-1" style={{ color: "#ffd700" }}></i>
                                                        {benefitsCount}
                                                    </span>
                                                )}
                                            </div>

                                            {/* Progress Indicator */}
                                            <div className="d-flex justify-content-between align-items-center text-white-50 small mb-2">
                                                <span>الأذكار</span>
                                                <span>مشاهدة</span>
                                            </div>
                                            <div className="progress" style={{ height: "6px", background: "rgba(255, 255, 255, 0.1)" }}>
                                                <div className="progress-bar"
                                                     style={{
                                                         width: `${Math.min(100, categoryCount * 10)}%`,
                                                         background: "linear-gradient(90deg, #e6d5a8, #d4b483)"
                                                     }}
                                                     role="progressbar"
                                                     aria-valuenow={categoryCount}
                                                     aria-valuemin={0}
                                                     aria-valuemax={100}>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Hover Arrow */}
                                        <div className="position-absolute bottom-0 end-0 p-3">
                                            <span style={{ 
                                                color: "#e6d5a8",
                                                opacity: 0,
                                                transition: "opacity 0.3s",
                                                fontSize: "1.2rem"
                                            }}
                                            className="hover-arrow">
                                                ←
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </div>
                        );
                    })}
                </div>

                {/* Bottom Stats Card */}
                <div className="text-center mt-5">
                    <div className="d-inline-flex gap-4 p-4 rounded-4"
                         style={{
                             background: "rgba(30, 60, 44, 0.7)",
                             backdropFilter: "blur(5px)",
                             border: "1px solid rgba(230, 213, 168, 0.2)"
                         }}>
                        <div className="text-center">
                            <div className="fw-bold fs-3" style={{ color: "#e6d5a8" }}>{adhkarData.length}</div>
                            <div className="text-white-50">تصنيف</div>
                        </div>
                        <div className="vr" style={{ background: "rgba(230, 213, 168, 0.2)" }} />
                        <div className="text-center">
                            <div className="fw-bold fs-3" style={{ color: "#e6d5a8" }}>{totalAdhkar}</div>
                            <div className="text-white-50">ذكر</div>
                        </div>
                    </div>
                </div>

                {/* Quick Access Tip */}
                <div className="text-center mt-4">
                    <p className="small" style={{ color: "rgba(230, 213, 168, 0.5)" }}>
                        <i className="bi bi-mouse me-1"></i>
                        اضغط على أي تصنيف للبدء
                    </p>
                </div>
            </div>

            {/* Custom Animations */}
            <style>{`
                @keyframes float0 { 0%, 100% { transform: translateY(0px) rotate(0deg); } 50% { transform: translateY(-20px) rotate(5deg); } }
                @keyframes float1 { 0%, 100% { transform: translateY(0px) rotate(15deg); } 50% { transform: translateY(-15px) rotate(20deg); } }
                @keyframes float2 { 0%, 100% { transform: translateY(0px) rotate(30deg); } 50% { transform: translateY(-25px) rotate(35deg); } }
                @keyframes float3 { 0%, 100% { transform: translateY(0px) rotate(45deg); } 50% { transform: translateY(-20px) rotate(50deg); } }
                @keyframes float4 { 0%, 100% { transform: translateY(0px) rotate(60deg); } 50% { transform: translateY(-15px) rotate(65deg); } }

                .category-card:hover .hover-arrow {
                    opacity: 1 !important;
                }

                .category-card {
                    animation: fadeInUp 0.5s ease-out;
                    animation-fill-mode: both;
                }

                ${adhkarData.map((_, index) => `
                    .category-card:nth-child(${index + 1}) {
                        animation-delay: ${0.1 + index * 0.05}s;
                    }
                `).join('')}

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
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