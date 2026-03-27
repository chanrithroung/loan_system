"use client";

interface CongratulationsCardProps {
  name: string;
  count: number;
}

export function CongratulationsCard({ name, count }: CongratulationsCardProps) {
  return (
    <div className="card congrats-card h-full">
      <div className="flex flex-col justify-between h-full">
        <div>
          <h5 className="text-primary mb-1">Congratulations {name}! 🎉</h5>
          <p className="mb-4">You have done <span className="font-bold">{count}%</span> more sales today. Check your new badge in your profile.</p>
          <button className="button button-text button-secondary">View Badges</button>
        </div>
        <div className="congrats-illustration">
          <svg
            aria-hidden="true"
            className="congrats-svg"
            viewBox="0 0 220 160"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect x="32" y="18" width="156" height="108" rx="24" fill="url(#cardGlow)" />
            <rect x="52" y="34" width="116" height="76" rx="18" fill="white" fillOpacity="0.96" />
            <path d="M92 52H144" stroke="#BEC9E5" strokeWidth="8" strokeLinecap="round" />
            <path d="M92 70H132" stroke="#D9E1F5" strokeWidth="8" strokeLinecap="round" />
            <path d="M92 88H120" stroke="#E4EAFE" strokeWidth="8" strokeLinecap="round" />
            <circle cx="76" cy="73" r="18" fill="#EEF2FF" />
            <path d="M69 75.5L74 80.5L84.5 66.5" stroke="#696CFF" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="172" cy="48" r="22" fill="#696CFF" fillOpacity="0.14" />
            <path d="M171.5 35L175.8 43.8L185.5 45.2L178.5 52L180.1 61.6L171.5 57.1L162.9 61.6L164.5 52L157.5 45.2L167.2 43.8L171.5 35Z" fill="#696CFF" />
            <path d="M70 128L58 148H80L91 128H70Z" fill="#FFD28F" />
            <path d="M147 128L136 148H158L170 128H147Z" fill="#FFC66B" />
            <path d="M108 106C95.2 106 84.3 114.1 80.1 125.4H136.9C132.7 114.1 121.8 106 109 106H108Z" fill="#8FA2FF" />
            <path d="M108.5 74C97.5 74 88.5 83 88.5 94C88.5 98.6 90.1 102.8 92.8 106.2H124.2C126.9 102.8 128.5 98.6 128.5 94C128.5 83 119.5 74 108.5 74Z" fill="#696CFF" />
            <circle cx="40" cy="34" r="6" fill="#FFBDA7" />
            <circle cx="186" cy="132" r="8" fill="#B7E3FF" />
            <circle cx="26" cy="110" r="10" fill="#D9D4FF" />
            <defs>
              <linearGradient id="cardGlow" x1="32" y1="18" x2="188" y2="126" gradientUnits="userSpaceOnUse">
                <stop stopColor="#F3F4FF" />
                <stop offset="1" stopColor="#E1E6FF" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
      <style jsx>{`
        .flex { display: flex; }
        .flex-col { flex-direction: column; }
        .justify-between { justify-content: space-between; }
        .h-full { height: 100%; }
        .mb-1 { margin-bottom: 0.25rem; }
        .mb-4 { margin-bottom: 1rem; }
        .congrats-illustration {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 140px;
        }
        .congrats-svg {
          width: 100%;
          max-width: 180px;
          height: auto;
          filter: drop-shadow(0 18px 28px rgba(105, 108, 255, 0.18));
        }
      `}</style>
    </div>
  );
}
