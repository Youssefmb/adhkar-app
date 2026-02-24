import { useParams, Link } from "react-router-dom";
import adhkarData from "../../public/adhkar.json";
import DhikrCard from "../components/DhikrCard";
import { useEffect, useState } from "react";

export default function CategoryDetails() {
    const { id } = useParams();
    const [showBackToTop, setShowBackToTop] = useState(false);
    
    const category = adhkarData.find((cat) => cat.id === Number(id));
    
    useEffect(() => {
        // Scroll to top when category changes
        window.scrollTo(0, 0);
    }, [id]);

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

    if (!category) {
        return (
            <div className="min-vh-100 d-flex align-items-center justify-content-center">
                <div className="text-center">
                    <h1 className="display-1 mb-4" style={{ color: "#d4a373" }}>❌</h1>
                    <h4 className="mb-4">لم يتم العثور على التصنيف</h4>
                    <Link to="/categories" className="btn btn-lg rounded-pill px-5"
                          style={{
                              background: "linear-gradient(135deg, #d4a373, #b17e55)",
                              color: "white",
                              border: "none"
                          }}>
                        العودة للتصنيفات
                    </Link>
                </div>
            </div>
        );
    }

    // Theme configurations for different categories
    const getThemeByCategory = (categoryName: string) => {
        const themes: { [key: string]: any } = {
            "أذكار الصباح": {
                gradient: "linear-gradient(135deg, #fef7e6 0%, #fff3d6 50%, #fef0d0 100%)",
                primaryColor: "#ffb347",
                secondaryColor: "#ff8c42",
                pattern: "sun",
                icon: "🌅",
                decoration: "☀️",
                verse: "وَسَبِّحْ بِحَمْدِ رَبِّكَ قَبْلَ طُلُوعِ الشَّمْسِ"
            },
            "أذكار المساء": {
                gradient: "linear-gradient(135deg, #0b1e33 0%, #1a2f4a 50%, #2d3f5e 100%)",
                primaryColor: "#87CEEB",
                secondaryColor: "#5F9EA0",
                pattern: "moon",
                icon: "🌙",
                decoration: "✨",
                verse: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ"
            },
            "أذكار بعد الصلاة": {
                gradient: "linear-gradient(135deg, #2c1810 0%, #4a2c1e 50%, #6b4a30 100%)",
                primaryColor: "#d4a373",
                secondaryColor: "#b17e55",
                pattern: "mosque",
                icon: "🕌",
                decoration: "🤲",
                verse: "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ"
            },
            "أذكار النوم": {
                gradient: "linear-gradient(135deg, #1a2f3a 0%, #2d4a5e 50%, #3d5f7a 100%)",
                primaryColor: "#a8d8ff",
                secondaryColor: "#7fb6e5",
                pattern: "sleep",
                icon: "😴",
                decoration: "💤",
                verse: "بِاسْمِكَ رَبِّي وَضَعْتُ جَنْبِي"
            },
            "أذكار الاستيقاظ": {
                gradient: "linear-gradient(135deg, #f5e6b8 0%, #f0d890 50%, #e5c67a 100%)",
                primaryColor: "#f4c542",
                secondaryColor: "#e6b422",
                pattern: "wake",
                icon: "☀️",
                decoration: "🌄",
                verse: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا"
            },
            "أذكار الأكل": {
                gradient: "linear-gradient(135deg, #4a3a2a 0%, #5d4a35 50%, #7a5f40 100%)",
                primaryColor: "#e8b87a",
                secondaryColor: "#d49b5c",
                pattern: "food",
                icon: "🍽️",
                decoration: "🍃",
                verse: "بِسْمِ اللَّهِ فِي أَوَّلِهِ وَآخِرِهِ"
            },
            "أذكار الخلاء": {
                gradient: "linear-gradient(135deg, #2c3e50 0%, #34495e 50%, #4a5b6e 100%)",
                primaryColor: "#95a5a6",
                secondaryColor: "#7f8c8d",
                pattern: "bathroom",
                icon: "🚪",
                decoration: "💧",
                verse: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ"
            },
            "أذكار الوضوء": {
                gradient: "linear-gradient(135deg, #1a4d5e 0%, #2c6b80 50%, #3d8ca3 100%)",
                primaryColor: "#7ec8e0",
                secondaryColor: "#5eb6d4",
                pattern: "water",
                icon: "💧",
                decoration: "🌊",
                verse: "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي وَوَسِّعْ لِي فِي دَارِي"
            },
            "أذكار المسجد": {
                gradient: "linear-gradient(135deg, #2a4a3a 0%, #3d6b55 50%, #4f8770 100%)",
                primaryColor: "#c4a77a",
                secondaryColor: "#b08e5a",
                pattern: "mosque",
                icon: "🕋",
                decoration: "🌙",
                verse: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ"
            },
            "أذكار السفر": {
                gradient: "linear-gradient(135deg, #4a6b7a 0%, #5d8295 50%, #7a9eb0 100%)",
                primaryColor: "#f0e6d2",
                secondaryColor: "#e0d0b0",
                pattern: "travel",
                icon: "✈️",
                decoration: "🚗",
                verse: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا"
            },
            "أذكار المطر": {
                gradient: "linear-gradient(135deg, #3a5f6b 0%, #4d7a8a 50%, #6096aa 100%)",
                primaryColor: "#b0e0ff",
                secondaryColor: "#8fc9ff",
                pattern: "rain",
                icon: "☔",
                decoration: "💧",
                verse: "اللَّهُمَّ صَيِّبًا نَافِعًا"
            },
            "أذكار الريح": {
                gradient: "linear-gradient(135deg, #4a5b5e 0%, #60757a 50%, #789096 100%)",
                primaryColor: "#d4e0e5",
                secondaryColor: "#b8ccd4",
                pattern: "wind",
                icon: "🌪️",
                decoration: "🍃",
                verse: "اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا"
            },
            "أذكار الفزع": {
                gradient: "linear-gradient(135deg, #4a2e2e 0%, #6b3f3f 50%, #8c5151 100%)",
                primaryColor: "#f0a0a0",
                secondaryColor: "#e07a7a",
                pattern: "fear",
                icon: "🤲",
                decoration: "🕊️",
                verse: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ"
            },
            "أذكار الكرب": {
                gradient: "linear-gradient(135deg, #3a2e4a 0%, #4f3f6b 50%, #65518c 100%)",
                primaryColor: "#c0a8f0",
                secondaryColor: "#a88ae0",
                pattern: "distress",
                icon: "💭",
                decoration: "✨",
                verse: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ"
            }
        };

        return themes[categoryName] || {
            gradient: "linear-gradient(135deg, #1e3c2c 0%, #2d5a3c 50%, #3e7a4e 100%)",
            primaryColor: "#e6d5a8",
            secondaryColor: "#d4b483",
            pattern: "default",
            icon: "📖",
            decoration: "✨",
            verse: "الَّذِينَ يَذْكُرُونَ اللَّهَ قِيَامًا وَقُعُودًا"
        };
    };

    const theme = getThemeByCategory(category.category);
    
    // Generate pattern based on theme
    const getPatternOverlay = () => {
        switch(theme.pattern) {
            case "sun":
                return {
                    backgroundImage: `radial-gradient(circle at 30px 30px, ${theme.primaryColor} 2px, transparent 2px)`,
                    backgroundSize: "60px 60px"
                };
            case "moon":
                return {
                    backgroundImage: `radial-gradient(circle at 20px 20px, white 1px, transparent 1px)`,
                    backgroundSize: "40px 40px"
                };
            case "mosque":
                return {
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 10L50 30L30 50L10 30L30 10Z' stroke='${encodeURIComponent(theme.primaryColor)}' fill='none' stroke-width='1'/%3E%3C/svg%3E")`,
                    backgroundSize: "60px 60px"
                };
            case "water":
                return {
                    backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 20px, ${theme.primaryColor}40 20px, ${theme.primaryColor}40 40px)`
                };
            default:
                return {
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='20' cy='20' r='3' stroke='${encodeURIComponent(theme.primaryColor)}' fill='none' stroke-width='1'/%3E%3C/svg%3E")`,
                    backgroundSize: "40px 40px"
                };
        }
    };

    return (
        <div className="min-vh-100 position-relative overflow-hidden"
             style={{
                 background: theme.gradient,
                 transition: "background 0.5s ease"
             }}>
            
            {/* Dynamic Pattern Overlay */}
            <div className="position-absolute w-100 h-100 opacity-10"
                 style={getPatternOverlay()}>
            </div>

            {/* Floating Decorations */}
            <div className="position-absolute top-0 start-0 p-5">
                <div style={{
                    fontSize: "6rem",
                    opacity: 0.1,
                    animation: "floatDecoration 6s ease-in-out infinite",
                    color: theme.primaryColor
                }}>
                    {theme.decoration}
                </div>
            </div>

            <div className="position-absolute bottom-0 end-0 p-5">
                <div style={{
                    fontSize: "6rem",
                    opacity: 0.1,
                    animation: "floatDecoration 6s ease-in-out infinite 2s",
                    color: theme.primaryColor
                }}>
                    {theme.decoration}
                </div>
            </div>

            {/* Animated Particles */}
            {[...Array(15)].map((_, i) => (
                <div key={i}
                     className="position-absolute rounded-circle"
                     style={{
                         top: `${Math.random() * 100}%`,
                         left: `${Math.random() * 100}%`,
                         width: `${Math.random() * 6 + 2}px`,
                         height: `${Math.random() * 6 + 2}px`,
                         background: theme.primaryColor,
                         opacity: 0.1,
                         animation: `particleFloat ${Math.random() * 8 + 4}s linear infinite`,
                         animationDelay: `${Math.random() * 5}s`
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
                        background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                        zIndex: 1000,
                        animation: "fadeInUp 0.3s ease-out",
                        transition: "transform 0.3s ease",
                        boxShadow: `0 4px 15px ${theme.primaryColor}80`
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
            <div className="container position-relative py-5" style={{ maxWidth: "800px" }}>
                {/* Navigation Header */}
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <Link to="/adhkar" 
                          className="btn btn-sm rounded-pill d-flex align-items-center gap-2"
                          style={{
                              background: `rgba(${parseInt(theme.primaryColor.slice(1,3), 16)}, ${parseInt(theme.primaryColor.slice(3,5), 16)}, ${parseInt(theme.primaryColor.slice(5,7), 16)}, 0.15)`,
                              color: theme.primaryColor,
                              border: `1px solid ${theme.primaryColor}40`,
                              backdropFilter: "blur(5px)",
                              padding: "0.6rem 1.2rem"
                          }}>
                        <span>←</span>
                        <span>كل التصنيفات</span>
                    </Link>

                    <span className="badge rounded-pill px-4 py-2"
                          style={{
                              background: `rgba(${parseInt(theme.primaryColor.slice(1,3), 16)}, ${parseInt(theme.primaryColor.slice(3,5), 16)}, ${parseInt(theme.primaryColor.slice(5,7), 16)}, 0.15)`,
                              color: theme.primaryColor,
                              border: `1px solid ${theme.primaryColor}40`,
                              backdropFilter: "blur(5px)"
                          }}>
                        <i className="bi bi-book me-2"></i>
                        {category.array.length} أذكار
                    </span>
                </div>

                {/* Category Header Card */}
                <div className="card border-0 shadow-lg mb-5 overflow-hidden text-center"
                     style={{
                         borderRadius: "40px",
                         background: "rgba(255, 255, 255, 0.1)",
                         backdropFilter: "blur(10px)",
                         border: `2px solid ${theme.primaryColor}30`,
                         boxShadow: `0 20px 40px rgba(0, 0, 0, 0.3)`
                     }}>
                    
                    <div className="card-body p-5">
                        {/* Icon Circle */}
                        <div className="position-relative mx-auto mb-4 d-flex align-items-center justify-content-center"
                             style={{
                                 width: "100px",
                                 height: "100px",
                                 background: `rgba(${parseInt(theme.primaryColor.slice(1,3), 16)}, ${parseInt(theme.primaryColor.slice(3,5), 16)}, ${parseInt(theme.primaryColor.slice(5,7), 16)}, 0.15)`,
                                 borderRadius: "50%",
                                 border: `2px solid ${theme.primaryColor}40`,
                                 animation: "pulseIcon 2s ease-in-out infinite"
                             }}>
                            <span style={{ fontSize: "3rem" }}>{theme.icon}</span>
                        </div>

                        {/* Title */}
                        <h1 className="display-5 fw-bold mb-3" 
                            style={{
                                color: theme.primaryColor,
                                fontFamily: "'Amiri', serif",
                                textShadow: `0 0 20px ${theme.primaryColor}40`
                            }}>
                            {category.category}
                        </h1>

                        {/* Quranic Verse */}
                        <p className="mb-4" style={{ color: "rgba(255, 255, 255, 0.8)", fontSize: "1.1rem" }}>
                            {theme.verse}
                        </p>

                        {/* Quick Stats */}
                        <div className="d-flex justify-content-center gap-3">
                            <span className="badge rounded-pill px-4 py-3"
                                  style={{
                                      background: `rgba(${parseInt(theme.primaryColor.slice(1,3), 16)}, ${parseInt(theme.primaryColor.slice(3,5), 16)}, ${parseInt(theme.primaryColor.slice(5,7), 16)}, 0.1)`,
                                      color: "white",
                                      border: `1px solid ${theme.primaryColor}40`,
                                      fontSize: "1rem"
                                  }}>
                                <i className="bi bi-repeat me-2"></i>
                                إجمالي التكرارات: {category.array.reduce((acc: number, item: any) => acc + (item.count || item.repeat || 0), 0)}
                            </span>
                            <span className="badge rounded-pill px-4 py-3"
                                  style={{
                                      background: `rgba(${parseInt(theme.primaryColor.slice(1,3), 16)}, ${parseInt(theme.primaryColor.slice(3,5), 16)}, ${parseInt(theme.primaryColor.slice(5,7), 16)}, 0.1)`,
                                      color: "white",
                                      border: `1px solid ${theme.primaryColor}40`,
                                      fontSize: "1rem"
                                  }}>
                            </span>
                        </div>
                    </div>
                </div>

                {/* Dhikr Cards Container */}
                <div className="dhikr-list">
                    {category.array.map((item: any, index: number) => (
                        <div key={item.id || index} className="mb-4 dhikr-card-wrapper">
                            <DhikrCard
                                text={item.zekr || item.text}
                                repeat={item.count || item.repeat || 1}
                                bless={item.bless}
                            />
                        </div>
                    ))}
                </div>

                {/* Completion Tracker */}
                <div className="text-center mt-5">
                    <div className="d-inline-flex align-items-center gap-3 p-3 rounded-4"
                         style={{
                             background: "rgba(0, 0, 0, 0.3)",
                             backdropFilter: "blur(5px)",
                             border: `1px solid ${theme.primaryColor}30`
                         }}>
                        <div className="d-flex align-items-center gap-2">
                            <i className="bi bi-check-circle-fill" style={{ color: theme.primaryColor }}></i>
                            <span style={{ color: "rgba(255, 255, 255, 0.9)" }}>
                                حفظ التقدم تلقائياً
                            </span>
                        </div>
                    </div>
                </div>

                {/* Footer Navigation */}
                <div className="d-flex justify-content-between mt-5">
                    <Link to="/adhkar" 
                          className="btn rounded-pill px-4 py-2"
                          style={{
                              background: "rgba(255, 255, 255, 0.1)",
                              color: "white",
                              border: `1px solid ${theme.primaryColor}40`,
                              backdropFilter: "blur(5px)"
                          }}>
                        ← العودة للتصنيفات
                    </Link>

                    <Link to="/" 
                          className="btn rounded-pill px-4 py-2"
                          style={{
                              background: `linear-gradient(135deg, ${theme.primaryColor}, ${theme.secondaryColor})`,
                              color: "white",
                              border: "none"
                          }}>
                        الرئيسية
                    </Link>
                </div>
            </div>

            {/* Animations */}
            <style>{`
                @keyframes floatDecoration {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-30px) rotate(10deg); }
                }

                @keyframes particleFloat {
                    0% { transform: translateY(0) translateX(0); opacity: 0; }
                    10% { opacity: 0.2; }
                    90% { opacity: 0.2; }
                    100% { transform: translateY(-100vh) translateX(100px); opacity: 0; }
                }

                @keyframes pulseIcon {
                    0%, 100% { transform: scale(1); box-shadow: 0 0 20px ${theme.primaryColor}40; }
                    50% { transform: scale(1.05); box-shadow: 0 0 40px ${theme.primaryColor}60; }
                }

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

                .dhikr-card-wrapper {
                    animation: slideUp 0.5s ease-out;
                    animation-fill-mode: both;
                }

                ${category.array.map((_: any, index: number) => `
                    .dhikr-card-wrapper:nth-child(${index + 1}) {
                        animation-delay: ${0.1 + index * 0.05}s;
                    }
                `).join('')}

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