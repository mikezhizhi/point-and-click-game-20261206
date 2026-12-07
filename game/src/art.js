// The Clockwork Attic — painted art: every brush stroke of the attic scene.
// One clear job: draw the room, the clock, the owl, Pip and the props on a canvas.

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function plank(ctx, x, y, w, h, base, dark) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, base);
  g.addColorStop(1, dark);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 1;
  ctx.strokeRect(x + 0.5, y + 0.5, w - 1, h - 1);
}

export function drawRoom(ctx, t) {
  // wall
  const wall = ctx.createLinearGradient(0, 0, 0, 660);
  wall.addColorStop(0, '#3a2417');
  wall.addColorStop(0.6, '#4a2f1d');
  wall.addColorStop(1, '#33200f');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 1280, 660);
  // wall planks
  ctx.strokeStyle = 'rgba(0,0,0,0.18)';
  for (let y = 40; y < 660; y += 56) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(1280, y); ctx.stroke();
  }
  // roof beams
  ctx.fillStyle = '#241407';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1280, 0); ctx.lineTo(1280, 26); ctx.lineTo(0, 90); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, 90); ctx.lineTo(340, 0); ctx.lineTo(380, 0); ctx.lineTo(60, 110); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1280, 26); ctx.lineTo(900, 0); ctx.lineTo(940, 0); ctx.lineTo(1280, 60); ctx.closePath(); ctx.fill();
  // floor
  for (let i = 0; i < 8; i++) {
    plank(ctx, 0, 600 + i * 8, 1280, 8, i % 2 ? '#5a3a20' : '#63431f', '#4a2e15');
  }
  // warm lamp glow from the left
  const glow = ctx.createRadialGradient(240, 300, 20, 240, 300, 520);
  glow.addColorStop(0, 'rgba(255,190,90,0.20)');
  glow.addColorStop(1, 'rgba(255,190,90,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 1280, 720);
  // dust motes drifting in the light
  ctx.fillStyle = 'rgba(255,220,150,0.5)';
  for (let i = 0; i < 26; i++) {
    const x = (i * 173 + t * (6 + (i % 5))) % 1280;
    const y = 60 + ((i * 97) % 560) + Math.sin(t * 0.7 + i) * 8;
    ctx.beginPath(); ctx.arc(x, y, 1.6, 0, Math.PI * 2); ctx.fill();
  }
}

export function drawWindow(ctx, t) {
  const cx = 1096, cy = 144, r = 88;
  // frame
  ctx.fillStyle = '#1d1206';
  ctx.beginPath(); ctx.arc(cx, cy, r + 10, 0, Math.PI * 2); ctx.fill();
  // night sky
  const sky = ctx.createRadialGradient(cx - 20, cy - 30, 8, cx, cy, r);
  sky.addColorStop(0, '#2c4a7a');
  sky.addColorStop(1, '#101c33');
  ctx.fillStyle = sky;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  // stars
  ctx.fillStyle = '#fff';
  const stars = [[1050, 90], [1120, 80], [1150, 130], [1030, 150], [1090, 70], [1140, 180]];
  for (const [sx, sy] of stars) {
    ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2 + sx);
    ctx.beginPath(); ctx.arc(sx, sy, 1.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // moon
  ctx.fillStyle = '#f4ead0';
  ctx.beginPath(); ctx.arc(cx + 26, cy - 34, 22, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#d9cba6';
  ctx.beginPath(); ctx.arc(cx + 18, cy - 40, 5, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(cx + 32, cy - 26, 4, 0, Math.PI * 2); ctx.fill();
  // rooftops silhouette
  ctx.fillStyle = '#0a1226';
  ctx.beginPath();
  ctx.moveTo(cx - r, cy + 62);
  ctx.lineTo(cx - 52, cy + 30); ctx.lineTo(cx - 20, cy + 52);
  ctx.lineTo(cx + 12, cy + 26); ctx.lineTo(cx + 48, cy + 56);
  ctx.lineTo(cx + r, cy + 34); ctx.lineTo(cx + r, cy + r);
  ctx.lineTo(cx - r, cy + r);
  ctx.closePath(); ctx.fill();
  // cross bars
  ctx.strokeStyle = '#1d1206';
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke();
  // brass rim
  ctx.strokeStyle = '#b08d3e';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(cx, cy, r + 2, 0, Math.PI * 2); ctx.stroke();
}

export function drawClock(ctx, state, t) {
  const x = 150, y = 108, w = 196, h = 512;
  // case
  const wood = ctx.createLinearGradient(x, y, x + w, y);
  wood.addColorStop(0, '#5d3416');
  wood.addColorStop(0.5, '#7a4a22');
  wood.addColorStop(1, '#4a270f');
  ctx.fillStyle = wood;
  rr(ctx, x, y, w, h, 14); ctx.fill();
  ctx.strokeStyle = '#2c1708';
  ctx.lineWidth = 3;
  rr(ctx, x, y, w, h, 14); ctx.stroke();
  // brass trim
  ctx.strokeStyle = '#c9a24a';
  ctx.lineWidth = 2;
  rr(ctx, x + 10, y + 10, w - 20, h - 20, 10); ctx.stroke();
  // face
  ctx.fillStyle = '#f2e7c8';
  ctx.beginPath(); ctx.arc(x + w / 2, y + 108, 72, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#8a6d2f';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x + w / 2, y + 108, 72, 0, Math.PI * 2); ctx.stroke();
  // numerals
  ctx.fillStyle = '#3a2a12';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  for (let i = 1; i <= 12; i++) {
    const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
    ctx.fillText(String(i), x + w / 2 + Math.cos(a) * 56, y + 108 + Math.sin(a) * 56);
  }
  // hands: frozen at five to midnight until wound, then ticking
  const cx = x + w / 2, cy = y + 108;
  let hourA, minA;
  if (state.clockWound) {
    const secs = t % 60;
    minA = (secs / 60) * Math.PI * 2 - Math.PI / 2;
    hourA = ((11.95 + secs / 3600) / 12) * Math.PI * 2 - Math.PI / 2;
  } else {
    hourA = (11.92 / 12) * Math.PI * 2 - Math.PI / 2;
    minA = (55 / 60) * Math.PI * 2 - Math.PI / 2;
  }
  ctx.strokeStyle = '#2c1e08';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(hourA) * 38, cy + Math.sin(hourA) * 38); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(minA) * 58, cy + Math.sin(minA) * 58); ctx.stroke();
  ctx.fillStyle = '#b08d3e';
  ctx.beginPath(); ctx.arc(cx, cy, 6, 0, Math.PI * 2); ctx.fill();
  // glass door + pendulum
  ctx.fillStyle = state.clockFixed ? 'rgba(120,90,40,0.25)' : 'rgba(60,40,20,0.55)';
  rr(ctx, x + 34, y + 220, w - 68, 240, 8); ctx.fill();
  if (state.clockFixed) {
    // cogwheel heart
    drawGear(ctx, cx, y + 300, 26, '#c9a24a', 0.3);
    if (state.clockWound) {
      const swing = Math.sin(t * 2.2) * 0.35;
      ctx.strokeStyle = '#d8b25e';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx, y + 330); ctx.lineTo(cx + Math.sin(swing) * 52, y + 330 + Math.cos(swing) * 52); ctx.stroke();
      ctx.fillStyle = '#c9a24a';
      ctx.beginPath(); ctx.arc(cx + Math.sin(swing) * 52, y + 330 + Math.cos(swing) * 52, 15, 0, Math.PI * 2); ctx.fill();
    } else {
      ctx.strokeStyle = '#8a6d2f';
      ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(cx, y + 330); ctx.lineTo(cx, y + 382); ctx.stroke();
      ctx.fillStyle = '#c9a24a';
      ctx.beginPath(); ctx.arc(cx, y + 382, 15, 0, Math.PI * 2); ctx.fill();
    }
  } else {
    // empty socket where the cog belongs
    ctx.strokeStyle = 'rgba(0,0,0,0.6)';
    ctx.lineWidth = 2;
    ctx.setLineDash([5, 5]);
    ctx.beginPath(); ctx.arc(cx, y + 300, 26, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(255,220,150,0.85)';
    ctx.font = '13px Georgia, serif';
    ctx.fillText('a cog should sit here', cx, y + 300);
  }
  // base + finial
  ctx.fillStyle = '#3a2009';
  rr(ctx, x - 8, y + h - 18, w + 16, 18, 6); ctx.fill();
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath(); ctx.arc(x + w / 2, y - 6, 9, 0, Math.PI * 2); ctx.fill();
}

export function drawGear(ctx, cx, cy, r, color, rot) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(rot);
  ctx.fillStyle = color;
  for (let i = 0; i < 8; i++) {
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-4, -r - 8, 8, 12);
  }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.45, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#f2e7c8';
  ctx.beginPath(); ctx.arc(0, 0, r * 0.18, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawOwl(ctx, state, t) {
  const x = 600, y = 200;
  // perch beam
  ctx.fillStyle = '#241407';
  ctx.fillRect(500, 286, 200, 14);
  // tail
  ctx.fillStyle = '#6b4a26';
  ctx.beginPath();
  ctx.moveTo(x - 18, y + 62); ctx.lineTo(x - 30, y + 96); ctx.lineTo(x - 6, y + 92);
  ctx.closePath(); ctx.fill();
  // body
  const body = ctx.createLinearGradient(x - 42, y, x + 42, y);
  body.addColorStop(0, '#8a6a3a');
  body.addColorStop(0.5, '#a8874e');
  body.addColorStop(1, '#6b4a26');
  ctx.fillStyle = body;
  ctx.beginPath(); ctx.ellipse(x, y + 34, 42, 58, 0, 0, Math.PI * 2); ctx.fill();
  // belly gears (it is clockwork)
  drawGear(ctx, x, y + 44, 13, '#c9a24a', t * 0.4);
  drawGear(ctx, x - 20, y + 62, 8, '#8a6d2f', -t * 0.6);
  // wings
  ctx.fillStyle = '#5d3f1c';
  ctx.beginPath(); ctx.ellipse(x - 40, y + 30, 14, 40, 0.35, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 40, y + 30, 14, 40, -0.35, 0, Math.PI * 2); ctx.fill();
  // head + ear tufts
  ctx.fillStyle = '#a8874e';
  ctx.beginPath(); ctx.arc(x, y - 18, 36, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x - 32, y - 44); ctx.lineTo(x - 40, y - 66); ctx.lineTo(x - 16, y - 50); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 32, y - 44); ctx.lineTo(x + 40, y - 66); ctx.lineTo(x + 16, y - 50); ctx.closePath(); ctx.fill();
  // eyes (blink now and then)
  const blink = (t % 4.2) < 0.14 ? 0.15 : 1;
  for (const ex of [x - 15, x + 15]) {
    ctx.fillStyle = '#f2e7c8';
    ctx.beginPath(); ctx.ellipse(ex, y - 22, 12, 12 * blink, 0, 0, Math.PI * 2); ctx.fill();
    if (blink > 0.5) {
      ctx.fillStyle = '#1c1206';
      ctx.beginPath(); ctx.arc(ex, y - 22, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(ex + 2, y - 24, 1.8, 0, Math.PI * 2); ctx.fill();
    }
  }
  // beak
  ctx.fillStyle = '#d8a24a';
  ctx.beginPath(); ctx.moveTo(x - 7, y - 10); ctx.lineTo(x + 7, y - 10); ctx.lineTo(x, y + 2); ctx.closePath(); ctx.fill();
  // feet
  ctx.strokeStyle = '#d8a24a';
  ctx.lineWidth = 3;
  for (const fx of [x - 14, x + 14]) {
    ctx.beginPath(); ctx.moveTo(fx, y + 88); ctx.lineTo(fx, y + 98); ctx.stroke();
  }
}

export function drawPip(ctx, t) {
  // Pip, the clockmaker's apprentice — small figure in a green apron, brass goggles on cap.
  const x = 470, ground = 640;
  const bob = Math.sin(t * 1.6) * 2;
  // legs
  ctx.fillStyle = '#2c2118';
  ctx.fillRect(x - 16, ground - 52 + bob, 12, 52);
  ctx.fillRect(x + 4, ground - 52 - bob * 0.5, 12, 52);
  // boots
  ctx.fillStyle = '#4a2f14';
  rr(ctx, x - 20, ground - 10, 18, 10, 3); ctx.fill();
  rr(ctx, x + 2, ground - 10, 18, 10, 3); ctx.fill();
  // apron body
  ctx.fillStyle = '#3f6b4a';
  rr(ctx, x - 24, ground - 128 + bob, 48, 80, 12); ctx.fill();
  ctx.fillStyle = '#2c4a34';
  ctx.fillRect(x - 24, ground - 128 + bob, 48, 10);
  // shirt sleeves + arms
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath(); ctx.ellipse(x - 28, ground - 96 + bob, 9, 26, 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(x + 28, ground - 96 + bob, 9, 26, -0.3, 0, Math.PI * 2); ctx.fill();
  // head
  ctx.fillStyle = '#f0c8a0';
  ctx.beginPath(); ctx.arc(x, ground - 150 + bob, 24, 0, Math.PI * 2); ctx.fill();
  // cap + goggles
  ctx.fillStyle = '#5a3a20';
  ctx.beginPath(); ctx.arc(x, ground - 156 + bob, 25, Math.PI, 0); ctx.fill();
  ctx.fillRect(x - 25, ground - 158 + bob, 50, 6);
  ctx.strokeStyle = '#c9a24a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x - 10, ground - 158 + bob, 8, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 10, ground - 158 + bob, 8, 0, Math.PI * 2); ctx.stroke();
  // eyes + smile
  ctx.fillStyle = '#1c1206';
  ctx.beginPath(); ctx.arc(x - 8, ground - 150 + bob, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(x + 8, ground - 150 + bob, 2.6, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#7a4a26';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, ground - 142 + bob, 7, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // wrench in hand
  ctx.strokeStyle = '#c8ccd4';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x + 30, ground - 78 + bob); ctx.lineTo(x + 44, ground - 108 + bob); ctx.stroke();
  ctx.fillStyle = '#c8ccd4';
  ctx.beginPath(); ctx.arc(x + 45, ground - 110 + bob, 6, 0, Math.PI * 2); ctx.fill();
  // name tag
  ctx.fillStyle = 'rgba(20,12,6,0.75)';
  rr(ctx, x - 26, ground + 6, 52, 18, 6); ctx.fill();
  ctx.fillStyle = '#f2e7c8';
  ctx.font = '12px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('Pip', x, ground + 15);
}

export function drawWorkbench(ctx, state, t) {
  const x = 884, y = 372, w = 320, h = 248;
  // table top
  ctx.fillStyle = '#6b4423';
  rr(ctx, x, y + 150, w, 22, 6); ctx.fill();
  ctx.fillStyle = '#54341a';
  ctx.fillRect(x + 12, y + 172, 16, 76);
  ctx.fillRect(x + w - 28, y + 172, 16, 76);
  // tools on the bench
  ctx.strokeStyle = '#c8ccd4';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x + 40, y + 130); ctx.lineTo(x + 90, y + 96); ctx.stroke(); // screwdriver
  ctx.fillStyle = '#a33';
  ctx.fillRect(x + 30, y + 126, 14, 12);
  drawGear(ctx, x + 150, y + 120, 16, '#8a6d2f', 0.5); // spare gear
  drawGear(ctx, x + 186, y + 132, 10, '#c9a24a', 1.1);
  // oil can
  ctx.fillStyle = '#7a7f8a';
  rr(ctx, x + 220, y + 100, 34, 50, 6); ctx.fill();
  ctx.fillRect(x + 252, y + 108, 22, 8);
  // drawer
  ctx.fillStyle = '#4a2f14';
  rr(ctx, x + 24, y + 40, 130, 84, 6); ctx.fill();
  ctx.strokeStyle = '#c9a24a';
  ctx.lineWidth = 2;
  rr(ctx, x + 24, y + 40, 130, 84, 6); ctx.stroke();
  ctx.fillStyle = '#c9a24a';
  ctx.beginPath(); ctx.arc(x + 89, y + 82, 6, 0, Math.PI * 2); ctx.fill();
  // the hidden cogwheel glints until found
  if (!state.gearFound) {
    const glint = 0.5 + 0.5 * Math.sin(t * 3);
    ctx.fillStyle = `rgba(255,230,140,${0.5 + glint * 0.5})`;
    ctx.beginPath(); ctx.arc(x + 120, y + 52, 5 + glint * 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#f2e7c8';
    ctx.font = 'italic 13px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('something glints…', x + 140, y + 56);
  }
  // hanging tools on the wall above
  ctx.strokeStyle = '#c8ccd4';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x + 260, y + 10); ctx.lineTo(x + 260, y + 60); ctx.stroke();
  ctx.beginPath(); ctx.arc(x + 260, y + 66, 8, 0, Math.PI * 2); ctx.stroke();
  // shelf with jars
  ctx.fillStyle = '#54341a';
  ctx.fillRect(x + 180, y + 8, 120, 10);
  for (const [jx, jc] of [[x + 190, '#c98a4a'], [x + 225, '#7a9a5a'], [x + 260, '#8a6a9a']]) {
    ctx.fillStyle = jc;
    rr(ctx, jx, y - 26, 24, 34, 4); ctx.fill();
  }
}

export function drawChest(ctx, state, t) {
  const x = 668, y = 516, w = 204, h = 140;
  // golden glow when open
  if (state.chestOpen) {
    const glow = ctx.createRadialGradient(x + w / 2, y, 10, x + w / 2, y, 260);
    glow.addColorStop(0, 'rgba(255,210,110,0.55)');
    glow.addColorStop(1, 'rgba(255,210,110,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(x - 160, y - 200, w + 320, 340);
  }
  // body
  const wood = ctx.createLinearGradient(x, y, x + w, y);
  wood.addColorStop(0, '#6b4423');
  wood.addColorStop(0.5, '#8a5a2e');
  wood.addColorStop(1, '#54341a');
  ctx.fillStyle = wood;
  rr(ctx, x, y + 34, w, h - 34, 10); ctx.fill();
  // brass bands
  ctx.fillStyle = '#b08d3e';
  ctx.fillRect(x + 26, y + 34, 12, h - 34);
  ctx.fillRect(x + w - 38, y + 34, 12, h - 34);
  // lid
  ctx.save();
  ctx.translate(x, y + 34);
  if (state.chestOpen) ctx.rotate(-0.9);
  ctx.fillStyle = '#7a4a22';
  rr(ctx, 0, -34, w, 40, 12); ctx.fill();
  ctx.fillStyle = '#b08d3e';
  ctx.fillRect(26, -34, 12, 40);
  ctx.fillRect(w - 38, -34, 12, 40);
  ctx.restore();
  // lock
  if (!state.chestOpen) {
    ctx.fillStyle = '#c9a24a';
    rr(ctx, x + w / 2 - 16, y + 22, 32, 26, 5); ctx.fill();
    ctx.fillStyle = '#3a2a12';
    ctx.beginPath(); ctx.arc(x + w / 2, y + 34, 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(x + w / 2 - 2, y + 34, 4, 10);
  } else {
    // music box inside, glowing
    ctx.fillStyle = '#f2e7c8';
    rr(ctx, x + 52, y - 6, 100, 40, 6); ctx.fill();
    ctx.strokeStyle = '#b08d3e';
    ctx.lineWidth = 2;
    rr(ctx, x + 52, y - 6, 100, 40, 6); ctx.stroke();
    drawGear(ctx, x + w / 2, y + 14, 10, '#c9a24a', t);
    ctx.fillStyle = '#3a2a12';
    ctx.font = '11px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('♪', x + 66, y + 8);
    ctx.fillText('♪', x + w - 66, y + 2);
  }
}
