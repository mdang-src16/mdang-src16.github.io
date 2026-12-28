/* The moving lines in the hero and the footer. They draw one still frame when paused. */
const loop = (draw, el) => {
  let on = false,
    seen = true,
    id = 0,
    t = 0,
    last = 0;
  const step = now => {
    id = 0;
    if (!on || !seen) return;
    t += Math.min(50, now - (last || now));
    last = now;
    draw(t / 1000);
    id = requestAnimationFrame(step);
  };
  const go = () => {
    if (on && seen && !id) {
      last = 0;
      id = requestAnimationFrame(step);
    }
  };
  const eye = new IntersectionObserver(e => {
    seen = e[0].isIntersecting;
    go();
  });
  eye.observe(el);
  return {
    play() {
      on = true;
      go();
    },
    pause() {
      on = false;
    },
    still() {
      draw(t / 1000);
    },
    stop() {
      on = false;
      eye.disconnect();
    }
  };
};

/* Contour lines, taken from the GEHA Ventures pattern. The ground rises under the pointer.
   shift: start on another part of the pattern. hot: which of the 14 lines get the purple gradient.
   zoom: higher packs the lines closer. from: where the gradient starts, 0 is the left edge. */
const contours = (cv, box, { shift = 0, hot: lit = [7], zoom = 1, from = 0.3 } = {}) => {
  const g = cv.getContext('2d'),
    css = getComputedStyle(cv),
    S = 13,
    tint = n => css.getPropertyValue(n).trim(),
    g1 = tint('--g1'),
    g2 = tint('--g2'),
    line = css.color,
    at = { x: 0.74, y: 0.45, h: 0, to: 0 };
  let W, H, C, R, F;
  const size = () => {
    const r = cv.getBoundingClientRect(),
      d = Math.min(2, devicePixelRatio);
    W = r.width;
    H = r.height;
    cv.width = W * d;
    cv.height = H * d;
    g.setTransform(d, 0, 0, d, 0, 0);
    C = Math.ceil(W / S) + 1;
    R = Math.ceil(H / S) + 1;
    F = new Float32Array(C * R);
  };
  let toX = at.x,
    toY = at.y;
  box.addEventListener('pointermove', e => {
    const r = cv.getBoundingClientRect();
    toX = (e.clientX - r.left) / r.width;
    toY = (e.clientY - r.top) / r.height;
    at.to = 1;
  });
  box.addEventListener('pointerleave', () => (at.to = 0));
  const draw = t => {
    at.x += (toX - at.x) * 0.045;
    at.y += (toY - at.y) * 0.045;
    at.h += (at.to - at.h) * 0.03;
    const px = at.x * W,
      py = at.y * H;
    for (let j = 0; j < R; j++)
      for (let i = 0; i < C; i++) {
        const x = ((i * S) / 250) * zoom + shift,
          y = ((j * S) / 250) * zoom,
          dx = (i * S - px) / 130,
          dy = (j * S - py) / 130;
        F[j * C + i] =
          Math.sin(x * 1.3 + t * 0.16) +
          Math.sin(y * 1.9 - t * 0.12 + x * 0.6) +
          0.8 * Math.sin((x - y) * 1.5 + t * 0.1) +
          0.5 * Math.sin(x * 2.7 + y * 2.1 - t * 0.14) +
          at.h * 1.7 * Math.exp(-(dx * dx + dy * dy));
      }
    g.clearRect(0, 0, W, H);
    const hot = g.createLinearGradient(W * from, 0, W * 0.85, 0);
    hot.addColorStop(0, g1);
    hot.addColorStop(1, g2);
    g.lineWidth = 1;
    for (let n = 0; n < 14; n++) {
      const L = -2.6 + n * 0.4;
      g.beginPath();
      for (let j = 0; j < R - 1; j++)
        for (let i = 0; i < C - 1; i++) {
          const a = F[j * C + i],
            b = F[j * C + i + 1],
            c = F[(j + 1) * C + i + 1],
            d = F[(j + 1) * C + i];
          const k = (a > L) | ((b > L) << 1) | ((c > L) << 2) | ((d > L) << 3);
          if (!k || k === 15) continue;
          /* Where the line crosses the top, right, bottom and left side of this small square. */
          const X = i * S,
            Y = j * S,
            tx = X + ((L - a) / (b - a)) * S,
            ry = Y + ((L - b) / (c - b)) * S,
            bx = X + ((L - d) / (c - d)) * S,
            ly = Y + ((L - a) / (d - a)) * S,
            R1 = X + S,
            B1 = Y + S;
          switch (k) {
            case 1:
            case 14:
              g.moveTo(X, ly);
              g.lineTo(tx, Y);
              break;
            case 2:
            case 13:
              g.moveTo(tx, Y);
              g.lineTo(R1, ry);
              break;
            case 3:
            case 12:
              g.moveTo(X, ly);
              g.lineTo(R1, ry);
              break;
            case 4:
            case 11:
              g.moveTo(R1, ry);
              g.lineTo(bx, B1);
              break;
            case 6:
            case 9:
              g.moveTo(tx, Y);
              g.lineTo(bx, B1);
              break;
            case 7:
            case 8:
              g.moveTo(X, ly);
              g.lineTo(bx, B1);
              break;
            case 5:
              g.moveTo(X, ly);
              g.lineTo(tx, Y);
              g.moveTo(R1, ry);
              g.lineTo(bx, B1);
              break;
            case 10:
              g.moveTo(tx, Y);
              g.lineTo(R1, ry);
              g.moveTo(bx, B1);
              g.lineTo(X, ly);
              break;
          }
        }
      g.strokeStyle = lit.includes(n) ? hot : line;
      g.stroke();
    }
  };
  size();
  const m = loop(draw, box),
    stop = m.stop,
    ro = new ResizeObserver(() => {
      size();
      m.still();
    });
  ro.observe(cv);
  m.stop = () => {
    stop();
    ro.disconnect();
  };
  return m;
};
