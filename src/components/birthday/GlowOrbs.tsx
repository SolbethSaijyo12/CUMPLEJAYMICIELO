const GlowOrbs = () => (
  <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
    <div
      className="glow-orb animate-float-slow"
      style={{ width: 500, height: 500, top: "-10%", left: "-10%", background: "hsl(285 90% 55%)" }}
    />
    <div
      className="glow-orb animate-float"
      style={{ width: 400, height: 400, top: "40%", right: "-15%", background: "hsl(310 80% 50%)", animationDelay: "2s" }}
    />
    <div
      className="glow-orb animate-float-slow"
      style={{ width: 450, height: 450, bottom: "-10%", left: "30%", background: "hsl(270 90% 50%)", animationDelay: "4s" }}
    />
  </div>
);

export default GlowOrbs;
