import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="min-vh-100 d-flex align-items-center justify-content-center position-relative overflow-hidden"
            style={{
                background: "linear-gradient(135deg, #0b2a1f 0%, #1a4b2e 50%, #2d6a4f 100%)",
            }}>

            {/* Islamic Geometric Pattern Overlay */}
            <div className="position-absolute w-100 h-100 opacity-10"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5L55 30L30 55L5 30L30 5Z' stroke='%23ffffff' fill='none' stroke-width='0.5'/%3E%3Cpath d='M30 15L45 30L30 45L15 30L30 15Z' stroke='%23ffffff' fill='none' stroke-width='0.5'/%3E%3C/svg%3E")`,
                    backgroundSize: "60px 60px",
                    opacity: 0.1
                }}>
            </div>

            {/* Decorative Crescent and Star */}
            <div className="position-absolute top-0 start-0 p-5">
                <div style={{ fontSize: "4rem", opacity: 0.2, color: "#fbbf24" }}>
                    ☪️
                </div>
            </div>

            <div className="container position-relative" style={{ maxWidth: "400px" }}>
                {/* Main Content Card */}
                <div className="card border-0 shadow-lg overflow-hidden"
                    style={{
                        borderRadius: "30px",
                        background: "rgba(255, 255, 255, 0.95)",
                        backdropFilter: "blur(10px)"
                    }}>

                    {/* Decorative Top Border */}
                    <div className="d-flex justify-content-center gap-2 py-3"
                        style={{
                            background: "linear-gradient(90deg, transparent, #d4b48c, transparent)"
                        }}>
                        {[...Array(5)].map((_, i) => (
                            <div key={i}
                                className="rounded-circle"
                                style={{
                                    width: "8px",
                                    height: "8px",
                                    background: "#b4865b"
                                }}
                            />
                        ))}
                    </div>

                    <div className="card-body p-5 text-center">
                        {/* Title with Islamic Calligraphy Style */}
                        <div className="mb-5">
                            <h1 className="display-3 fw-bold mb-2"
                                style={{
                                    color: "#1e4b3c",
                                    fontFamily: "'Amiri', 'Traditional Arabic', serif",
                                    textShadow: "2px 2px 4px rgba(0,0,0,0.1)"
                                }}>
                                أذكار
                            </h1>
                            <div className="d-flex justify-content-center align-items-center gap-3">
                                <div style={{ width: "50px", height: "2px", background: "linear-gradient(90deg, transparent, #b4865b)" }} />
                                <span style={{ color: "#b4865b", fontSize: "1.2rem" }}>﷽</span>
                                <div style={{ width: "50px", height: "2px", background: "linear-gradient(90deg, #b4865b, transparent)" }} />
                            </div>
                            <p className="text-muted mt-3" style={{ fontSize: "1.1rem" }}>
                                أذكار الصباح والمساء
                            </p>
                        </div>

                        {/* Menu Items */}
                        <div className="d-flex flex-column gap-3">
                            <Link to="/morning"
                                className="text-decoration-none"
                                style={{ transition: "transform 0.2s" }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.02)"}
                                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}>
                                <div className="p-4 rounded-4"
                                    style={{
                                        background: "linear-gradient(135deg, #fef7e6 0%, #fff 100%)",
                                        border: "2px solid #f0e0c0",
                                        boxShadow: "0 4px 12px rgba(180, 134, 91, 0.15)"
                                    }}>
                                    <div className="d-flex align-items-center justify-content-between">
                                        <span className="display-6" style={{ fontSize: "2rem" }}>🌅</span>
                                        <span className="fs-3 fw-bold" style={{ color: "#b17e55" }}>
                                            أذكار الصباح
                                        </span>
                                        <span className="text-muted">←</span>
                                    </div>
                                </div>
                            </Link>

                            <Link to="/evening"
                                className="text-decoration-none"
                                style={{ transition: "transform 0.2s" }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.02)"}
                                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}>
                                <div className="p-4 rounded-4"
                                    style={{
                                        background: "linear-gradient(135deg, #e8f0fe 0%, #fff 100%)",
                                        border: "2px solid #b0c8e0",
                                        boxShadow: "0 4px 12px rgba(44, 82, 130, 0.15)"
                                    }}>
                                    <div className="d-flex align-items-center justify-content-between">
                                        <span className="display-6" style={{ fontSize: "2rem" }}>🌙</span>
                                        <span className="fs-3 fw-bold" style={{ color: "#2c5282" }}>
                                            أذكار المساء
                                        </span>
                                        <span className="text-muted">←</span>
                                    </div>
                                </div>
                            </Link>

                            <Link to="/prayer"
                                className="text-decoration-none"
                                style={{ transition: "transform 0.2s" }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.02)"}
                                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}>
                                <div className="p-4 rounded-4"
                                    style={{
                                        background: "linear-gradient(135deg, #f0e8f5 0%, #fff 100%)",
                                        border: "2px solid #c4b0d0",
                                        boxShadow: "0 4px 12px rgba(106, 76, 147, 0.15)"
                                    }}>
                                    <div className="d-flex align-items-center justify-content-between">
                                        <span className="display-6" style={{ fontSize: "2rem" }}>🕌</span>
                                        <span className="fs-3 fw-bold" style={{ color: "#6a4c93" }}>
                                            أذكار بعد الصلاة
                                        </span>
                                        <span className="text-muted">←</span>
                                    </div>
                                </div>
                            </Link>

                            {/* New Button for All Adhkars */}
                            <Link to="/adhkar"
                                className="text-decoration-none"
                                style={{ transition: "transform 0.2s" }}
                                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.02)"}
                                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}>
                                <div className="p-4 rounded-4"
                                    style={{
                                        background: "linear-gradient(135deg, #e8e0d0 0%, #fff 100%)",
                                        border: "2px dashed #b4865b",
                                        boxShadow: "0 4px 12px rgba(180, 134, 91, 0.1)"
                                    }}>
                                    <div className="d-flex align-items-center justify-content-between">
                                        <span className="display-6" style={{ fontSize: "2rem" }}>📖</span>
                                        <span className="fs-3 fw-bold" style={{ color: "#8b6b4d" }}>
                                            جميع الأذكار
                                        </span>
                                        <span className="text-muted">←</span>
                                    </div>
                                </div>
                            </Link>
                        </div>

                        {/* Stats Badge */}
                        <div className="mt-4">
                            <span className="badge rounded-pill px-4 py-2"
                                  style={{
                                      background: "rgba(180, 134, 91, 0.1)",
                                      color: "#8b6b4d",
                                      border: "1px solid rgba(180, 134, 91, 0.3)",
                                      fontSize: "0.95rem"
                                  }}>
                                <i className="bi bi-grid-3x3-gap-fill me-2"></i>
                                14+ تصنيف • 100+ ذكر
                            </span>
                        </div>

                        {/* Footer Decoration */}
                        <div className="mt-5">
                            <div className="d-flex justify-content-center gap-3">
                                {[...Array(3)].map((_, i) => (
                                    <div key={i}
                                        className="rounded-pill"
                                        style={{
                                            width: "30px",
                                            height: "3px",
                                            background: i === 1 ? "#b4865b" : "#e0d5c0"
                                        }}
                                    />
                                ))}
                            </div>
                            <p className="text-muted small mt-3">
                                بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Decorative Corner Elements */}
            <div className="position-absolute bottom-0 end-0 p-5"
                style={{ transform: "rotate(180deg)" }}>
                <div style={{ fontSize: "3rem", opacity: 0.2, color: "#fbbf24" }}>
                    ☪️
                </div>
            </div>
        </div>
    );
}