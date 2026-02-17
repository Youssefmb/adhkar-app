import { useState, useEffect } from "react";

interface Props {
  text: string;
  repeat: number;
  bless?: string;
}

export default function DhikrCard({ text, repeat, bless }: Props) {
  const [count, setCount] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const completed = count >= repeat;
  const progressPercentage = Math.min((count / repeat) * 100, 100);

  // Reset click animation
  useEffect(() => {
    if (isClicked) {
      const timer = setTimeout(() => setIsClicked(false), 200);
      return () => clearTimeout(timer);
    }
  }, [isClicked]);

  const handleIncrement = () => {
    if (!completed) {
      setCount(prev => prev + 1);
      setIsClicked(true);
    }
  };

  return (
    <>
      <div className="card border-0 shadow-sm overflow-hidden transition-all"
           style={{
             borderRadius: "24px",
             background: "rgba(255, 255, 255, 0.95)",
             backdropFilter: "blur(10px)",
             border: completed 
               ? "2px solid rgba(16, 185, 129, 0.3)" 
               : "2px solid rgba(255, 180, 70, 0.2)",
             transform: isHovered ? "translateY(-4px)" : "translateY(0)",
             boxShadow: isHovered 
               ? "0 20px 25px -5px rgba(255, 180, 70, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" 
               : "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
             transition: "all 0.3s ease"
           }}
           onMouseEnter={() => setIsHovered(true)}
           onMouseLeave={() => setIsHovered(false)}>
        
        {/* Progress Bar with Islamic Pattern */}
        <div className="position-relative" style={{ height: "6px" }}>
          <div className="w-100 h-100 bg-light" />
          <div className="position-absolute top-0 start-0 h-100"
               style={{
                 width: `${progressPercentage}%`,
                 background: completed 
                   ? "linear-gradient(90deg, #10b981, #34d399)"
                   : "linear-gradient(90deg, #ffb347, #ff8c42)",
                 transition: "width 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                 borderRadius: "0 3px 3px 0"
               }}>
            {/* Decorative dots on progress bar */}
            {progressPercentage > 20 && (
              <div className="position-absolute end-0 top-50 translate-middle-y">
                <div className="d-flex gap-1">
                  {[...Array(3)].map((_, i) => (
                    <div key={i}
                         className="rounded-circle bg-white"
                         style={{ width: "4px", height: "4px", opacity: 0.5 }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="card-body p-4">
          {/* Dhikr Text with Arabic styling */}
          <div className="mb-4 text-center">
            <p className="fs-3 fw-bold mb-3" 
               style={{
                 color: "#2d3e50",
                 fontFamily: "'Amiri', 'Traditional Arabic', serif",
                 lineHeight: 1.8,
                 textShadow: "0 1px 2px rgba(0,0,0,0.05)"
               }}>
              {text}
            </p>
            
            {/* Decorative separator */}
            <div className="d-flex justify-content-center align-items-center gap-2">
              <div style={{ width: "30px", height: "2px", background: "linear-gradient(90deg, transparent, #ffb347)" }} />
              <span style={{ color: "#ffb347", fontSize: "1rem" }}>✦</span>
              <div style={{ width: "30px", height: "2px", background: "linear-gradient(90deg, #ffb347, transparent)" }} />
            </div>
          </div>

          {/* Counter and Controls */}
          <div className="d-flex justify-content-between align-items-center">
            {/* Blessing Button */}
            <div>
              {bless && bless.trim() !== "" && (
                <button
                  className="btn btn-link text-decoration-none p-0 d-flex align-items-center gap-1"
                  onClick={() => setShowModal(true)}
                  style={{
                    color: "#b17e55",
                    fontSize: "0.95rem",
                    transition: "all 0.2s"
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = "#ff8c42"}
                  onMouseLeave={(e) => e.currentTarget.style.color = "#b17e55"}>
                  <i className="bi bi-star-fill" style={{ color: "#ffb347", fontSize: "1.1rem" }}></i>
                  <span>الفضل</span>
                </button>
              )}
            </div>

            {/* Counter Circle */}
            <div className="position-relative">
              <svg width="80" height="80" viewBox="0 0 100 100">
                {/* Background circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke="#f0f0f0"
                  strokeWidth="8"
                />
                {/* Progress circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  fill="none"
                  stroke={completed ? "#10b981" : "#ffb347"}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 45}`}
                  strokeDashoffset={`${2 * Math.PI * 45 * (1 - count / repeat)}`}
                  transform="rotate(-90 50 50)"
                  style={{ transition: "stroke-dashoffset 0.5s ease" }}
                />
                {/* Counter text */}
                <text
                  x="50"
                  y="50"
                  textAnchor="middle"
                  dy="0.3em"
                  fontSize="24"
                  fontWeight="bold"
                  fill={completed ? "#10b981" : "#2d3e50"}>
                  {count}
                </text>
                <text
                  x="50"
                  y="70"
                  textAnchor="middle"
                  fontSize="12"
                  fill="#999">
                  /{repeat}
                </text>
              </svg>
            </div>

            {/* Action Button */}
            <button
              className={`btn rounded-pill px-4 py-2 d-flex align-items-center gap-2 ${
                completed ? "btn-success" : ""
              }`}
              disabled={completed}
              onClick={handleIncrement}
              style={{
                background: completed 
                  ? "linear-gradient(135deg, #10b981, #059669)"
                  : "linear-gradient(135deg, #ffb347, #ff8c42)",
                border: "none",
                color: "white",
                fontWeight: "bold",
                boxShadow: isClicked && !completed 
                  ? "0 0 0 3px rgba(255, 180, 70, 0.3)" 
                  : "none",
                transform: isClicked && !completed ? "scale(0.95)" : "scale(1)",
                transition: "all 0.2s ease"
              }}>
              {completed ? (
                <>
                  <i className="bi bi-check-lg"></i>
                  <span>تم</span>
                </>
              ) : (
                <>
                  <span>+1</span>
                  <i className="bi bi-plus-circle"></i>
                </>
              )}
            </button>
          </div>

          {/* Completion Badge */}
          {completed && (
            <div className="position-absolute top-0 end-0 m-3">
              <span className="badge rounded-pill bg-success px-3 py-2">
                <i className="bi bi-check-circle-fill me-1"></i>
                مكتمل
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Enhanced Modal */}
      {showModal && (
        <div
          className="modal fade show d-block"
          tabIndex={-1}
          style={{ 
            backgroundColor: "rgba(0,0,0,0.5)", 
            backdropFilter: "blur(8px)",
            animation: "fadeIn 0.3s ease"
          }}
          onClick={() => setShowModal(false)}>
          
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 overflow-hidden"
                 style={{
                   borderRadius: "30px",
                   background: "linear-gradient(135deg, #fff, #fffaf0)"
                 }}>
              
              {/* Modal Header with Islamic Pattern */}
              <div className="position-relative p-4 pb-0">
                <div className="position-absolute top-0 start-0 w-100"
                     style={{
                       height: "8px",
                       background: "linear-gradient(90deg, #ffb347, #ff8c42, #ffb347)"
                     }}
                />
                
                <div className="d-flex justify-content-between align-items-center">
                  <h4 className="fw-bold m-0" style={{ color: "#b17e55" }}>
                    <i className="bi bi-star-fill me-2" style={{ color: "#ffb347" }}></i>
                    فضل الذكر
                  </h4>
                  <button
                    type="button"
                    className="btn-close"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowModal(false);
                    }}
                  />
                </div>
              </div>

              {/* Modal Body */}
              <div className="modal-body p-4">
                <div className="p-4 rounded-4"
                     style={{
                       background: "rgba(255, 180, 70, 0.05)",
                       border: "1px solid rgba(255, 180, 70, 0.2)"
                     }}>
                  <p className="fs-5 mb-0" style={{ lineHeight: 1.8, color: "#2d3e50" }}>
                    {bless}
                  </p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="modal-footer border-0 pt-0 pb-4 px-4">
                <button
                  className="btn w-100 py-3 rounded-pill fw-bold"
                  onClick={() => setShowModal(false)}
                  style={{
                    background: "linear-gradient(135deg, #ffb347, #ff8c42)",
                    color: "white",
                    border: "none"
                  }}>
                  إغلاق
                  <i className="bi bi-x-lg ms-2"></i>
                </button>
              </div>

              {/* Decorative Elements */}
              <div className="position-absolute bottom-0 start-0 p-3 opacity-25">
                <i className="bi bi-star-fill" style={{ fontSize: "2rem", color: "#ffb347" }}></i>
              </div>
              <div className="position-absolute top-0 end-0 p-3 opacity-25">
                <i className="bi bi-star-fill" style={{ fontSize: "2rem", color: "#ffb347" }}></i>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
      `}</style>
    </>
  );
}