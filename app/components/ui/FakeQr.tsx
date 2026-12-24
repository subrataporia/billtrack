/*
 * Decorative QR code (not scannable): 3 finder squares + pseudo-random
 * modules, always the same pattern. Used on the receipt (About) and the
 * "Scan & pay" card in the hero.
 */

const QR_SIZE = 21;
const qrModules: [number, number][] = [];
for (let y = 0; y < QR_SIZE; y++) {
  for (let x = 0; x < QR_SIZE; x++) {
    const inFinder = (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
    if (!inFinder && (x * 7 + y * 13 + x * y) % 5 < 2) qrModules.push([x, y]);
  }
}

function Finder({ x, y }: { x: number; y: number }) {
  return (
    <>
      <rect x={x} y={y} width={7} height={7} />
      <rect x={x + 1} y={y + 1} width={5} height={5} fill="white" />
      <rect x={x + 2} y={y + 2} width={3} height={3} />
    </>
  );
}

export default function FakeQr({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox={`0 0 ${QR_SIZE} ${QR_SIZE}`}
      fill="currentColor"
      shapeRendering="crispEdges"
    >
      <Finder x={0} y={0} />
      <Finder x={14} y={0} />
      <Finder x={0} y={14} />
      {qrModules.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width={1} height={1} />
      ))}
    </svg>
  );
}
