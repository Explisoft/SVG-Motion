/**
 * Zero-dependency ES module for animating SVG Motion actor part rules.
 * Usage:
 *   import { computePartTransform } from './animate.js';
 */
function round(num) {
  return Math.round(num * 1000) / 1000;
}

export function computePartTransform(rule, t) {
  const [px, py] = rule.pivot ?? [0, 0];
  const baseAngle = rule.baseAngle ?? 0;
  const amplitude = rule.amplitude ?? 0;
  const speed = rule.speed ?? 1;
  const phase = rule.phase ?? 0;

  switch (rule.motion) {
    case 'swing':
    case 'sway':
      return { transform: `rotate(${round(baseAngle + Math.sin(t * speed + phase) * amplitude)} ${px} ${py})` };
    case 'hold': {
      const out = { transform: `rotate(${round(baseAngle)} ${px} ${py})` };
      if (typeof rule.opacity === 'number') out.opacity = rule.opacity;
      return out;
    }
    case 'bob':
      return { transform: `translate(0 ${round(-Math.abs(Math.sin((t * speed) / 2 + phase)) * amplitude)})` };
    case 'spin':
      return { transform: `rotate(${round((baseAngle + t * speed) % 360)} ${px} ${py})` };
    case 'pulse': {
      const s = 1 + Math.sin(t * speed + phase) * amplitude;
      return { transform: `translate(${px} ${py}) scale(${round(s)}) translate(${-px} ${-py})` };
    }
    case 'flap': {
      const sy = 0.4 + 0.6 * Math.abs(Math.sin(t * speed + phase));
      return { transform: `translate(${px} ${py}) scale(1 ${round(sy)}) translate(${-px} ${-py})` };
    }
    default:
      return { transform: '' };
  }
}
