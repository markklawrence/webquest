const PARTICLES_DATA = Array.from({ length: 25 }, (_, i) => ({
  left: `${(i * 37 + 13) % 100}%`,
  animationDelay: `${(i * 23 + 7) % 12}s`,
  animationDuration: `${10 + ((i * 17 + 5) % 8)}s`,
  opacity: 0.2 + (((i * 41 + 19) % 70) / 100),
}));

function Particles() {
  return (
    <>
      {PARTICLES_DATA.map((style, i) => (
        <span
          key={i}
          className="particle"
          style={style}
        />
      ))}
    </>
  );
}

export default Particles;