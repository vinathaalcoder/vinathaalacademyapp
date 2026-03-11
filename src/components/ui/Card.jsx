// Standard Glassmorphism Card Wrapper
export function GlassCard({ children, className = '', hoverEffect = true, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`glass-card ${hoverEffect ? 'hover:border-primary/30 hover:-translate-y-1 hover:shadow-[0_8px_32px_rgba(255,107,0,0.15)]' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

// Topic Card for Study Section Grids
export function TopicCard({ icon, title, count, isCompleted, onClick }) {
  return (
    <GlassCard onClick={onClick} className="p-5 flex flex-col items-center justify-center text-center cursor-pointer group">
      <div className="text-4xl mb-3 drop-shadow-md group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="font-tamil font-bold text-lg text-white group-hover:text-primary transition-colors leading-tight mb-2">
        {title}
      </h3>
      <div className="flex items-center gap-2 mt-auto">
        <span className="text-xs bg-darkBg/50 text-textSecondary px-2 py-1 rounded-md border border-glass">
          {count} கேள்விகள்
        </span>
        {isCompleted && (
          <div className="w-6 h-6 rounded-full bg-success/20 flex items-center justify-center border border-success/50 shadow-[0_0_10px_rgba(0,255,136,0.3)]">
            <svg className="w-4 h-4 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>
    </GlassCard>
  );
}
