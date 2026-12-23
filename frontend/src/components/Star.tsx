// Six-pointed star, like the one in our logo
function Star() {
  const points = Array.from({ length: 12 }, (_, i) => {
    const r = i % 2 ? 4.6 : 12;
    const a = (Math.PI / 6) * i;
    return `${(12 + r * Math.sin(a)).toFixed(2)},${(12 - r * Math.cos(a)).toFixed(2)}`;
  }).join(" ");
  return (
    <svg className="star" viewBox="0 0 24 24" aria-hidden="true">
      <polygon points={points} />
    </svg>
  );
}

export default Star;
