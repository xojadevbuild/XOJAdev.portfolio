import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { soundFX } from '../utils/sound';

function createRoundedRectShape(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2;
  const y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

// High-DPI 1280x800 Retina Display scaled cleanly from 1920x1200 design grid
function drawScreenTexture(canvas, { modules, daysText, clientName, note }) {
  const ctx = canvas.getContext('2d');
  const W = 1920;
  const H = 1200;

  ctx.save();
  ctx.setTransform(canvas.width / W, 0, 0, canvas.height / H, 0, 0);

  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, '#090c14');
  bg.addColorStop(0.55, '#101626');
  bg.addColorStop(1, '#080a10');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Top macOS menu bar + Notch
  ctx.fillStyle = 'rgba(255,255,255,0.07)';
  ctx.fillRect(0, 0, W, 68);
  ctx.fillStyle = '#050608';
  ctx.beginPath();
  ctx.roundRect(W / 2 - 120, 0, 240, 46, [0, 0, 18, 18]);
  ctx.fill();

  ['#ff5f56', '#ffbd2e', '#27c93f'].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(46 + i * 28, 34, 9, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = '#e2e8f0';
  ctx.font = 'bold 26px monospace';
  ctx.fillText('XOJA.DEV  —  STUDIO WORKSPACE', 150, 43);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 22px monospace';
  ctx.fillText('● LIVE', W - 150, 42);

  // Left Pane: Code Editor
  const paneY = 104;
  const paneH = H - 150;
  const leftW = 860;

  ctx.fillStyle = 'rgba(15, 20, 32, 0.92)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(48, paneY, leftW, paneH, 28);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 22px monospace';
  ctx.fillText('src/xoja.order.ts', 86, paneY + 52);

  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.beginPath();
  ctx.moveTo(48, paneY + 76);
  ctx.lineTo(48 + leftW, paneY + 76);
  ctx.stroke();

  const safeClient = (clientName || 'Client').slice(0, 20);
  const safeScope = modules.join(' + ').slice(0, 30);
  const safeNote = (note || 'Custom Web & Telegram Bot').slice(0, 28);

  const codeRows = [
    ['01', 'import { createSystem } from "@xoja/dev";', '#c084fc'],
    ['02', '', '#cbd5e1'],
    ['03', 'const project = createSystem({', '#7dd3fc'],
    ['04', `  studio: "XOJA.DEV",`, '#a7f3d0'],
    ['05', `  client: "${safeClient}",`, '#fde68a'],
    ['06', `  stack:  "${safeScope}",`, '#f9a8d4'],
    ['07', `  notes:  "${safeNote}",`, '#cbd5e1'],
    ['08', `  eta:    "${daysText}"`, '#7dd3fc'],
    ['09', '});', '#7dd3fc'],
    ['10', '', '#cbd5e1'],
    ['11', 'await project.designUI();', '#38bdf8'],
    ['12', 'await project.deployProduction(); // 200 OK', '#4ade80'],
  ];

  codeRows.forEach(([num, txt, col], i) => {
    const y = paneY + 138 + i * 64;
    ctx.fillStyle = '#475569';
    ctx.font = '600 24px monospace';
    ctx.fillText(num, 82, y);

    ctx.fillStyle = col;
    ctx.font = '600 25px monospace';
    ctx.fillText(txt, 142, y);
  });

  // Right Pane: XOJA.DEV Studio Output Card
  const rightX = 48 + leftW + 34;
  const rightW = W - rightX - 48;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(rightX, paneY, rightW, paneH, 28);
  ctx.fill();
  ctx.stroke();

  const brandGrad = ctx.createLinearGradient(rightX + 40, paneY + 90, rightX + 420, paneY + 90);
  brandGrad.addColorStop(0, '#ffffff');
  brandGrad.addColorStop(0.5, '#7dd3fc');
  brandGrad.addColorStop(1, '#f472b6');
  ctx.fillStyle = brandGrad;
  ctx.font = 'bold 68px sans-serif';
  ctx.fillText('XOJA.DEV', rightX + 46, paneY + 115);

  ctx.fillStyle = '#94a3b8';
  ctx.font = 'bold 22px monospace';
  ctx.fillText('DESIGN  ·  WEB  ·  TELEGRAM BOTS', rightX + 48, paneY + 162);

  let cy = paneY + 225;
  ctx.font = 'bold 26px sans-serif';
  modules.slice(0, 4).forEach((m) => {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
    ctx.beginPath();
    ctx.roundRect(rightX + 46, cy, rightW - 92, 66, 18);
    ctx.fill();

    ctx.fillStyle = '#090b10';
    ctx.fillText(`✓  ${m}`, rightX + 74, cy + 43);
    cy += 84;
  });

  ctx.fillStyle = 'rgba(56, 189, 248, 0.16)';
  ctx.strokeStyle = 'rgba(125, 211, 252, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(rightX + 46, paneY + paneH - 146, rightW - 92, 102, 20);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#bae6fd';
  ctx.font = 'bold 20px monospace';
  ctx.fillText('ESTIMATED LAUNCH', rightX + 72, paneY + paneH - 102);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 42px sans-serif';
  ctx.fillText(daysText, rightX + 72, paneY + paneH - 58);

  ctx.restore();
}

const KEY_ROWS = [
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0', '-', '='],
  ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', '[', ']'],
  ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', ';', "'", '↵'],
  ['⇧', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', ',', '.', '/', '⇧'],
  ['fn', '⌃', '⌥', '⌘', 'XOJA', '⌘', '⌥', '◀', '▼', '▶'],
];

// Batched single backlit QWERTY keyboard atlas texture (1 draw call instead of 58!)
function createKeyboardDeckTexture() {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 400;
  const ctx = c.getContext('2d');

  ctx.fillStyle = '#0c0e14';
  ctx.fillRect(0, 0, c.width, c.height);

  const padX = 24;
  const padY = 20;
  const rowGap = 12;
  const colGap = 10;
  const rows = KEY_ROWS.length;
  const cellH = (c.height - padY * 2 - rowGap * (rows - 1)) / rows;

  KEY_ROWS.forEach((row, r) => {
    const weights = row.map((ch) => (ch === 'XOJA' ? 3.2 : 1));
    const totalW = weights.reduce((a, b) => a + b, 0);
    const usableW = c.width - padX * 2 - colGap * (row.length - 1);
    const y = padY + r * (cellH + rowGap);

    let x = padX;
    row.forEach((ch, idx) => {
      const kw = (weights[idx] / totalW) * usableW;

      ctx.fillStyle = '#181c26';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(x, y, kw, cellH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#f8fafc';
      ctx.font = ch.length > 2 ? 'bold 18px monospace' : 'bold 24px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ch, x + kw / 2, y + cellH / 2 + 1);

      x += kw + colGap;
    });
  });

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBackLidTexture() {
  const c = document.createElement('canvas');
  c.width = 768;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#b9c2d0';
  ctx.fillRect(0, 0, c.width, c.height);

  const g = ctx.createLinearGradient(0, 0, c.width, c.height);
  g.addColorStop(0, 'rgba(255,255,255,0.45)');
  g.addColorStop(0.5, 'rgba(255,255,255,0.06)');
  g.addColorStop(1, 'rgba(15,23,42,0.18)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, c.width, c.height);

  ctx.fillStyle = '#090b10';
  ctx.beginPath();
  ctx.roundRect(c.width / 2 - 48, c.height / 2 - 72, 96, 96, 26);
  ctx.fill();

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 54px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('X', c.width / 2, c.height / 2 - 6);

  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 28px monospace';
  ctx.fillText('XOJA.DEV', c.width / 2, c.height / 2 + 64);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function MacBook3D({ approachRef, spinTrigger, modules, daysText, clientName, note }) {
  const mountRef = useRef(null);
  const screenCanvasRef = useRef(null);
  const screenTexRef = useRef(null);
  const spinTargetRef = useRef(0);

  useEffect(() => {
    if (spinTrigger > 0) {
      spinTargetRef.current += Math.PI * 2;
    }
  }, [spinTrigger]);

  useEffect(() => {
    if (screenCanvasRef.current && screenTexRef.current) {
      drawScreenTexture(screenCanvasRef.current, { modules, daysText, clientName, note });
      screenTexRef.current.needsUpdate = true;
    }
  }, [modules, daysText, clientName, note]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 140);
    camera.position.set(0, 2.0, 7.3);
    camera.lookAt(0, 0.35, 0);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const aniso = Math.min(4, renderer.capabilities.getMaxAnisotropy());

    // Studio Softbox Environment
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x232938);
    const softboxTop = new THREE.Mesh(
      new THREE.PlaneGeometry(16, 16),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    softboxTop.position.set(0, 7, 3);
    softboxTop.rotation.x = Math.PI / 2;
    const softboxLeft = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 9),
      new THREE.MeshBasicMaterial({ color: 0xe0f2fe })
    );
    softboxLeft.position.set(-7, 2, 4);
    softboxLeft.rotation.y = Math.PI / 2;
    const softboxRight = new THREE.Mesh(
      new THREE.PlaneGeometry(12, 9),
      new THREE.MeshBasicMaterial({ color: 0xfce7f3 })
    );
    softboxRight.position.set(7, 2, 4);
    softboxRight.rotation.y = -Math.PI / 2;
    envScene.add(softboxTop, softboxLeft, softboxRight);
    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    scene.add(new THREE.AmbientLight(0xffffff, 1.7));
    const key = new THREE.DirectionalLight(0xffffff, 2.6);
    key.position.set(2.5, 7, 6);
    scene.add(key);

    const deckLight = new THREE.PointLight(0xffffff, 6, 14);
    deckLight.position.set(0, 2.4, 1.8);
    scene.add(deckLight);

    const macGroup = new THREE.Group();
    scene.add(macGroup);

    const aluMat = new THREE.MeshStandardMaterial({
      color: 0xd5dce8,
      metalness: 0.8,
      roughness: 0.22,
      envMapIntensity: 1.4,
    });
    const darkTrimMat = new THREE.MeshStandardMaterial({
      color: 0x11141c,
      metalness: 0.4,
      roughness: 0.45,
    });
    const trackpadMat = new THREE.MeshStandardMaterial({
      color: 0xb6c0d0,
      metalness: 0.72,
      roughness: 0.16,
      envMapIntensity: 1.25,
    });

    // 1. Unibody Base
    const baseW = 3.6;
    const baseD = 2.45;
    const baseShape = createRoundedRectShape(baseW, baseD, 0.16);
    const baseGeo = new THREE.ExtrudeGeometry(baseShape, {
      depth: 0.12,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 2,
    });
    baseGeo.rotateX(Math.PI / 2);
    const baseMesh = new THREE.Mesh(baseGeo, aluMat);
    baseMesh.position.y = 0.07;
    macGroup.add(baseMesh);

    const notchMesh = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.04, 0.06), darkTrimMat);
    notchMesh.position.set(0, 0.055, baseD / 2 + 0.005);
    macGroup.add(notchMesh);

    [-0.35, -0.1, 0.15].forEach((pz) => {
      const port = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.032, 0.12), darkTrimMat);
      port.position.set(-baseW / 2 - 0.015, 0.01, pz);
      macGroup.add(port);
    });

    // Single Batched Backlit Keyboard Deck (1 draw call)
    const kbTex = createKeyboardDeckTexture();
    kbTex.anisotropy = aniso;
    const kbDeckGeo = new THREE.BoxGeometry(2.94, 0.026, 1.12);
    const kbTopMat = new THREE.MeshStandardMaterial({
      map: kbTex,
      emissiveMap: kbTex,
      emissive: new THREE.Color(0xdbeafe),
      emissiveIntensity: 0.42,
      roughness: 0.35,
    });
    const kbSideMat = new THREE.MeshStandardMaterial({ color: 0x11141c, roughness: 0.5 });
    const kbMesh = new THREE.Mesh(kbDeckGeo, [kbSideMat, kbSideMat, kbTopMat, kbSideMat, kbSideMat, kbSideMat]);
    kbMesh.position.set(0, 0.095, -0.32);
    macGroup.add(kbMesh);

    [-1.62, 1.62].forEach((sx) => {
      const grille = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.015, 1.08), darkTrimMat);
      grille.position.set(sx, 0.09, -0.32);
      macGroup.add(grille);
    });

    const tpMesh = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.016, 0.86), trackpadMat);
    tpMesh.position.set(0, 0.09, 0.68);
    macGroup.add(tpMesh);

    const hingeMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 2.75, 16), darkTrimMat);
    hingeMesh.rotation.z = Math.PI / 2;
    hingeMesh.position.set(0, 0.11, -baseD / 2 + 0.06);
    macGroup.add(hingeMesh);

    // 2. Hinged Lid Group + 1280x800 Crisp Retina Screen
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 0.11, -baseD / 2 + 0.06);
    macGroup.add(lidPivot);

    const lidH = 2.38;
    const lidShape = createRoundedRectShape(baseW, lidH, 0.15);
    const lidGeo = new THREE.ExtrudeGeometry(lidShape, {
      depth: 0.055,
      bevelEnabled: true,
      bevelThickness: 0.016,
      bevelSize: 0.016,
      bevelSegments: 2,
    });
    const lidMesh = new THREE.Mesh(lidGeo, aluMat);
    lidMesh.position.set(0, lidH / 2, -0.055);
    lidPivot.add(lidMesh);

    const bezelMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.46, 2.24), darkTrimMat);
    bezelMesh.position.set(0, lidH / 2, 0.018);
    lidPivot.add(bezelMesh);

    const scrCanvas = document.createElement('canvas');
    scrCanvas.width = 1280;
    scrCanvas.height = 800;
    screenCanvasRef.current = scrCanvas;
    const scrTex = new THREE.CanvasTexture(scrCanvas);
    scrTex.colorSpace = THREE.SRGBColorSpace;
    scrTex.anisotropy = aniso;
    scrTex.minFilter = THREE.LinearMipmapLinearFilter;
    scrTex.magFilter = THREE.LinearFilter;
    screenTexRef.current = scrTex;
    drawScreenTexture(scrCanvas, { modules, daysText, clientName, note });

    const screenMat = new THREE.MeshBasicMaterial({ map: scrTex });
    const screenMesh = new THREE.Mesh(new THREE.PlaneGeometry(3.34, 2.1), screenMat);
    screenMesh.position.set(0, lidH / 2 + 0.02, 0.022);
    lidPivot.add(screenMesh);

    const backTex = createBackLidTexture();
    backTex.anisotropy = aniso;
    const backPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.42, 2.22),
      new THREE.MeshStandardMaterial({ map: backTex, metalness: 0.6, roughness: 0.3 })
    );
    backPlane.position.set(0, lidH / 2, -0.074);
    backPlane.rotation.y = Math.PI;
    lidPivot.add(backPlane);

    let dragging = false;
    let prevX = 0;
    let dragAngle = 0.28;
    let vel = 0;
    let downX = 0;
    let hoverOrbitTarget = 0;
    let hoverOrbit = 0;

    const onDown = (e) => {
      dragging = true;
      prevX = e.clientX;
      downX = e.clientX;
    };

    const onHoverMove = (e) => {
      if (dragging) return;
      const rect = domEl.getBoundingClientRect();
      if (!rect.width) return;
      const norm = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      hoverOrbitTarget = norm * 0.72;
    };

    const onHoverLeave = () => {
      hoverOrbitTarget = 0;
    };

    const onMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - prevX;
      prevX = e.clientX;
      vel = dx * 0.011;
      dragAngle += vel;
    };

    const onUp = (e) => {
      if (!dragging) return;
      dragging = false;
      if (Math.abs(e.clientX - downX) < 6) {
        spinTargetRef.current += Math.PI * 2;
        soundFX.chime(620, 0.24);
      }
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', onDown);
    domEl.addEventListener('pointermove', onHoverMove, { passive: true });
    domEl.addEventListener('pointerleave', onHoverLeave);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerup', onUp);

    const ro = new ResizeObserver(() => {
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    ro.observe(container);

    let rafId = 0;
    let isVisible = false;
    let currentSpin = 0;
    let smoothAp = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }

      const t = clock.getElapsedTime();
      const targetAp = Math.max(0, Math.min(1, approachRef?.current ?? 1));
      smoothAp += (targetAp - smoothAp) * 0.14;

      const zPos = -18 * (1 - smoothAp);
      const scaleVal = 0.28 + smoothAp * 0.82;
      macGroup.position.z = zPos;
      macGroup.position.y = -0.32 + Math.sin(t * 1.4) * 0.03;
      macGroup.scale.setScalar(scaleVal);

      const closedAngle = Math.PI * 0.49;
      const openAngle = -0.26;
      lidPivot.rotation.x = closedAngle + (openAngle - closedAngle) * smoothAp;

      currentSpin += (spinTargetRef.current - currentSpin) * 0.048;
      hoverOrbit += (hoverOrbitTarget - hoverOrbit) * 0.08;
      if (!dragging) {
        dragAngle += vel;
        vel *= 0.94;
      }

      const scrollOrbit = smoothAp * Math.PI * 2;
      macGroup.rotation.y = dragAngle + hoverOrbit + scrollOrbit + currentSpin;

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    const startLoop = () => {
      if (!rafId) rafId = requestAnimationFrame(animate);
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible) startLoop();
      },
      { rootMargin: '250px' }
    );
    io.observe(container);

    return () => {
      isVisible = false;
      cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      domEl.removeEventListener('pointerdown', onDown);
      domEl.removeEventListener('pointermove', onHoverMove);
      domEl.removeEventListener('pointerleave', onHoverLeave);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      baseGeo.dispose();
      lidGeo.dispose();
      kbDeckGeo.dispose();
      kbTex.dispose();
      scrTex.dispose();
      backTex.dispose();
      envRT.dispose();
      renderer.dispose();
    };
  }, [approachRef]);

  return <div className="macbook-3d-canvas" ref={mountRef} data-cursor="DRAG 360°" />;
}
