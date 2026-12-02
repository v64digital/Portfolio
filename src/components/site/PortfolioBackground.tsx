
const MOTES = [
  { top: "12%", left: "18%", size: 3, delay: "0s", duration: "18s", opacity: 0.45 },
  { top: "22%", left: "75%", size: 2.5, delay: "3s", duration: "22s", opacity: 0.5 },
  { top: "35%", left: "42%", size: 3.5, delay: "6s", duration: "25s", opacity: 0.4 },
  { top: "48%", left: "88%", size: 2, delay: "1s", duration: "20s", opacity: 0.35 },
  { top: "60%", left: "15%", size: 3, delay: "4s", duration: "24s", opacity: 0.4 },
  { top: "72%", left: "62%", size: 2.5, delay: "7s", duration: "26s", opacity: 0.38 },
  { top: "85%", left: "30%", size: 3, delay: "2s", duration: "19s", opacity: 0.42 },
  { top: "18%", left: "90%", size: 2, delay: "5s", duration: "21s", opacity: 0.3 },
  { top: "42%", left: "8%", size: 2.5, delay: "8s", duration: "23s", opacity: 0.35 },
  { top: "68%", left: "82%", size: 3, delay: "3.5s", duration: "27s", opacity: 0.4 },
  { top: "92%", left: "70%", size: 2, delay: "6.5s", duration: "20s", opacity: 0.3 },
  { top: "8%", left: "50%", size: 2.5, delay: "1.5s", duration: "24s", opacity: 0.45 },
];




export function PortfolioBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      
      <div
        className="absolute inset-0 opacity-0 dark:opacity-100"
        style={{
          background: `
            radial-gradient(ellipse 1100px 750px at 50% -60px, rgba(23, 74, 139, 0.35), transparent 72%),
            radial-gradient(circle 850px at 85% 24%, rgba(23, 74, 139, 0.24), transparent 65%),
            radial-gradient(circle 900px at 12% 58%, rgba(23, 74, 139, 0.28), transparent 65%),
            radial-gradient(circle 750px at 88% 78%, rgba(23, 74, 139, 0.2), transparent 65%),
            radial-gradient(circle 600px at 50% 50%, rgba(23, 74, 139, 0.12), transparent 70%),
            linear-gradient(150deg, #0b1b2b 0%, #0b1b2b 32%, #09254a 68%, #0b1b2b 100%)
          `,
        }}
      />

      
      <div
        className="absolute inset-0 opacity-100 dark:opacity-0"
        style={{
          background: `
            radial-gradient(ellipse 900px 640px at 78% 22%, rgba(23, 74, 139, 0.2), transparent 70%),
            radial-gradient(ellipse 1200px 520px at 35% -60px, rgba(255, 255, 255, 0.95), transparent 65%),
            radial-gradient(circle 760px at 4% 96%, rgba(219, 230, 241, 0.28), transparent 65%),
            linear-gradient(165deg, #f5f9fd 0%, #f5f9fd 55%, #f5f9fd 100%)
          `,
        }}
      />

      
      <div className="absolute inset-0 hidden dark:block">
        <div className="absolute inset-0 motion-reduce:hidden">
          {MOTES.map((m, idx) => (
            <span
              key={idx}
              className="absolute rounded-full transition-opacity duration-700"
              style={{
                top: m.top,
                left: m.left,
                width: `${m.size}px`,
                height: `${m.size}px`,
                backgroundColor: "rgba(23, 74, 139, 0.75)",
                boxShadow: "0 0 8px 1px rgba(23, 74, 139, 0.55)",
                opacity: m.opacity,
                animation: `floatMote ${m.duration} ease-in-out infinite`,
                animationDelay: m.delay,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default PortfolioBackground;
