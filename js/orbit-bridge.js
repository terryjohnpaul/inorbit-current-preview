// These angles define the scroll-driven part of the wheel motion.
export const orbitStartAngle = 15;
export const orbitStopAngle = 51;
export const transferStart = 0.61;
export const transferEnd = 0.88;
const radians = Math.PI / 180;
export const guildCards = [
  { label: "Arcade", art: "images/guild/arcade-cabinet.png" },
  { label: "Dine In", art: "images/guild/dining-burger.png" },
  { label: "Shop", art: "images/guild/shopping-sneaker.png" },
  { label: "Cinema", art: "images/guild/cinema-projector.png" },
  { label: "Events", art: "images/guild/events-wristband.png" },
];
const clamp = (value) => Math.min(1, Math.max(0, value));
export const smooth = (value) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};
export function transferProgress(progress) {
  return smooth((progress - transferStart) / (transferEnd - transferStart));
}

function guildArtIndexAtOffset(offset) {
  // Stagger the artwork on successive turns of the spiral.
  const turn = Math.floor((offset + guildCards.length) / (guildCards.length * 2));
  const index = (offset + turn) % guildCards.length;
  return (index + guildCards.length) % guildCards.length;
}

const deckOffsets = [-4, -3, -5, -2, -1, 0, 1, 2, 4, 3];
const offsetsByArtwork = guildCards.map((_, index) =>
  deckOffsets.filter((offset) => guildArtIndexAtOffset(offset) === index),
);

const additionalCards = [
  { label: "Photo Booth", art: "images/guild/photo-booth.png" },
  { label: "Bowling", art: "images/guild/bowling.png" },
  { label: "Beauty", art: "images/guild/beauty.png" },
  { label: "Kids’ Play", art: "images/guild/kids-play.png" },
  { label: "Pottery", art: "images/guild/pottery.png" },
  { label: "Coffee", art: "images/guild/coffee.png" },
];
export const spiralCards = [...guildCards, ...additionalCards];

// Preserve the artwork positions used in the arc handoff, then cycle through the new illustrations.
const firstDeckOffset = -5;
const spiralSequence = [
  ...Array.from({ length: deckOffsets.length }, (_, index) => guildCards[guildArtIndexAtOffset(firstDeckOffset + index)]),
  additionalCards[0], additionalCards[1], guildCards[2],
  additionalCards[2], additionalCards[3], guildCards[3],
  additionalCards[4], additionalCards[5],
];
export const spiralEndOffset = firstDeckOffset + spiralSequence.length - 1;

export function guildArtworkAtOffset(offset) {
  const index = (offset - firstDeckOffset) % spiralSequence.length;
  return spiralSequence[(index + spiralSequence.length) % spiralSequence.length].art;
}

export function makeGuildCardFace(image, label) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 384;
  const context = canvas.getContext("2d");
  context.roundRect(0, 0, 384, 384, 384 * 0.08);
  context.clip();
  context.drawImage(image, 0, 0, 384, 384);
  if (label) {
    context.font = "600 40px Switzer, system-ui, sans-serif";
    context.textAlign = "center";
    context.textBaseline = "middle";
    const width = context.measureText(label).width + 52;
    context.beginPath();
    context.roundRect((384 - width) / 2, 228, width, 66, 33);
    context.fillStyle = "rgba(16, 20, 23, .9)";
    context.fill();
    context.fillStyle = "#fff";
    context.fillText(label, 192, 261);
  }
  return canvas;
}

export function measureOrbit(stage, canvas) {
  const bounds = canvas.getBoundingClientRect();
  const cards = Array.from(stage.querySelectorAll("[data-orbit-slot]"));
  const posesByArtwork = guildCards.map(() => []);
  for (const [slot, card] of cards.entries()) {
    const rect = card.getBoundingClientRect();
    const matrix = new DOMMatrixReadOnly(getComputedStyle(card).transform);
    const scale = Math.hypot(matrix.a, matrix.b);
    posesByArtwork[slot % guildCards.length].push({
      left: rect.left + rect.width / 2 - bounds.left,
      top: rect.top + rect.height / 2 - bounds.top,
      width: card.offsetWidth * scale,
      height: card.offsetHeight * scale,
      angle: -Math.atan2(matrix.b, matrix.a),
      opacity: Number(getComputedStyle(card.parentElement).opacity),
    });
  }
  const byOffset = new Map();
  for (const [index, poses] of posesByArtwork.entries()) {
    // Pair each matching image from left to right so the two copies don't cross.
    poses.sort((a, b) => a.left - b.left).forEach((pose, order) => {
      byOffset.set(offsetsByArtwork[index][order], pose);
    });
  }
  return { width: bounds.width, height: bounds.height, byOffset };
}

// Convert CSS pixels to the deck camera's perspective plane at z=0.
export function placeBridgeCard(mesh, uniforms, pose, viewport, camera, fraction, planeWidth, planeHeight) {
  if (!pose) {
    uniforms.uOrbitAlpha.value = smooth((fraction - 0.38) / 0.62);
    return;
  }
  const unitsPerPixel = 2 * Math.tan(camera.fov * radians / 2) * camera.position.z / viewport.height;
  const fromX = (pose.left - viewport.width / 2) * unitsPerPixel;
  const fromY = (viewport.height / 2 - pose.top) * unitsPerPixel;
  const lerp = (from, to) => from + (to - from) * fraction;
  mesh.position.set(lerp(fromX, mesh.position.x), lerp(fromY, mesh.position.y), mesh.position.z * fraction);
  mesh.rotation.set(0, mesh.rotation.y * fraction, lerp(pose.angle, mesh.rotation.z));
  mesh.scale.set(
    lerp(pose.width * unitsPerPixel / planeWidth, mesh.scale.x),
    lerp(pose.height * unitsPerPixel / planeHeight, mesh.scale.y),
    mesh.scale.z,
  );
  uniforms.uOrbitAlpha.value = pose.opacity + (1 - pose.opacity) * smooth((fraction - 0.12) / 0.7);
  uniforms.uBend.value *= fraction;
  uniforms.uSmear.value *= fraction;
}
