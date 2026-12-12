/* NowNow Tarot · Shared Roaming 4-Legged Black Cat & Audio Engine (Ported from index.html) */
(function () {
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

  /* === 1. FULL AUDIO PACK FROM INDEX.HTML === */
  const CAT_AUDIO_FILES = [
    'cat-baby.mp3', 'cat-chirp.mp3', 'cat-curious.mp3', 'cat-greet.mp3', 'cat-pout.mp3', 'cat-purr-chirp.mp3', 'cat-purr-cozy.mp3', 'cat-soft.mp3', 'cat-sweet.mp3', 'cat-tiny.mp3', 'cat-trill.mp3', 'cat-attention.mp3', 'cat-mew-playful.mp3', 'cat-mew-gentle.mp3', 'cat-kitty-sweet.mp3', 'cat-kitty-beg.mp3', 'cat-kitty-tiny.mp3', 'cat-kitty-hungry.mp3', 'cat-kitty-alert.mp3', 'cat-emi-01.mp3', 'cat-emi-02.mp3', 'cat-emi-03.mp3', 'cat-emi-04.mp3', 'cat-emi-05.mp3', 'cat-emi-06.mp3', 'cat-emi-07.mp3', 'cat-short-01.mp3', 'cat-short-02.mp3', 'cat-short-03.mp3'
  ];
  const CAT_PURR_AUDIO_FILE = 'meo-gu-gu.mp3';

  let soundOn = true;
  try { if (localStorage.getItem('nn_sound_on') === '0') soundOn = false; } catch (e) {}
  let audioCtx = null;
  const audioCache = new Map();
  let curMeow = null;
  let purrPlayer = null;
  let lastAudioIdx = -1;

  function getAudio(filename, vol) {
    let a = audioCache.get(filename);
    if (!a) {
      a = new Audio(filename);
      a.preload = 'none';
      audioCache.set(filename, a);
    }
    a.volume = vol;
    return a;
  }

  function playMeow(vol = 0.42) {
    if (!soundOn) return;
    try {
      let i = Math.floor(Math.random() * CAT_AUDIO_FILES.length);
      if (i === lastAudioIdx) i = (i + 1) % CAT_AUDIO_FILES.length;
      lastAudioIdx = i;
      if (curMeow) { try { curMeow.pause(); curMeow.currentTime = 0; } catch (_) {} }
      curMeow = getAudio(CAT_AUDIO_FILES[i], vol);
      curMeow.currentTime = 0;
      const p = curMeow.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (e) {}
  }

  function startPurr() {
    if (!soundOn) return;
    try {
      purrPlayer = getAudio(CAT_PURR_AUDIO_FILE, 0.34);
      purrPlayer.loop = true;
      const p = purrPlayer.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } catch (e) {}
  }

  function stopPurr() {
    if (!purrPlayer) return;
    try { purrPlayer.pause(); purrPlayer.currentTime = 0; } catch (e) {}
  }

  function playChime(freq = 660, dur = 0.22) {
    if (!soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.15, audioCtx.currentTime + dur);
      gain.gain.setValueAtTime(0.032, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (e) {}
  }

  /* === 2. EXACT 4-LEGGED ARTICULATED CAT RENDERER FROM INDEX.HTML === */
  let catRig = null;
function drawArticulatedBlackCat(ctx, x, y, scale, sec, rig) {
      const r = rig || catRig;
      const st = r.state;
      const isMoving = st === 'walk' || st === 'run';
      const isSleep = st === 'sleep';
      const isGroom = st === 'groom';
      const isLove = st === 'love';
      const isCurious = st === 'curious';
      const isGrabbed = st === 'grabbed';

      // Jump arc physics
      let jumpY = 0, sqX = 1, sqY = 1;
      if (st === 'jump' && r.jumpTime > 0) {
        const p = clamp(r.jumpTime / 0.62, 0, 1);
        if (p < 0.18) {
          const t0 = p / 0.18;
          sqX = 1 + 0.12 * t0; sqY = 1 - 0.14 * t0;
        } else if (p < 0.82) {
          const t1 = (p - 0.18) / 0.64;
          jumpY = -Math.sin(t1 * Math.PI) * 34;
          sqX = 0.94; sqY = 1.07;
        } else {
          const t2 = (p - 0.82) / 0.18;
          sqX = 1 + 0.08 * (1 - t2); sqY = 1 - 0.09 * (1 - t2);
        }
      }

      const breath = Math.sin(sec * (isSleep ? 2.1 : 3.2)) * 1.3;
      const furDark = '#120f14';
      const furMid = '#1f1a22';
      const rimGold = 'rgba(232, 186, 118, 0.72)';
      const earPink = '#8c3140';
      const collarRed = '#a8232d';

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(scale, scale);

      // Soft warm ground contact shadow (hidden while lifted in mid-air)
      if (!isGrabbed) {
        const shScale = isSleep ? 1.24 : (1 + jumpY * 0.01);
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(0, 2, 28 * shScale, 7.5 * shScale, 0, 0, Math.PI * 2);
        const shGrad = ctx.createRadialGradient(0, 2, 2, 0, 2, 30 * shScale);
        shGrad.addColorStop(0, 'rgba(6, 4, 3, 0.76)');
        shGrad.addColorStop(0.65, 'rgba(6, 4, 3, 0.32)');
        shGrad.addColorStop(1, 'rgba(6, 4, 3, 0)');
        ctx.fillStyle = shGrad;
        ctx.fill();
        ctx.restore();
      }

      ctx.translate(0, jumpY);
      ctx.scale(r.facing * sqX, sqY);

      if (isGrabbed) {
        // --- SCRUFF-GRABBED / XÁCH GÁY DANGLING POSE ---
        const swing = clamp(-(r.dragVx || 0) * 0.022, -0.52, 0.52) + Math.sin(sec * 7.2) * 0.06;
        const kick = Math.sin(sec * 18) * 4.5;
        ctx.save();
        // Pivot around the scruff of the neck right beneath the user's cursor/finger
        ctx.translate(0, -44);
        ctx.rotate(swing * r.facing);

        // Indignant swishing tail hanging below
        const tWave = Math.sin(sec * 12) * 8;
        ctx.beginPath();
        ctx.moveTo(-4, 34);
        ctx.bezierCurveTo(-18, 44 + tWave * 0.3, -16, 62 - tWave * 0.4, -4 + tWave * 0.6, 66);
        ctx.lineWidth = 5.2;
        ctx.lineCap = 'round';
        ctx.strokeStyle = furDark;
        ctx.stroke();
        ctx.lineWidth = 1.05;
        ctx.strokeStyle = rimGold;
        ctx.stroke();

        // Dangling hind legs kicking slightly
        const drawDangleLeg = (lx, ly, kx, ky, col) => {
          ctx.beginPath();
          ctx.moveTo(lx, ly);
          ctx.quadraticCurveTo(lx + kx * 0.4, ly + 10, lx + kx, ly + 18 + ky);
          ctx.lineWidth = 5.0;
          ctx.lineCap = 'round';
          ctx.strokeStyle = col;
          ctx.stroke();
          ctx.beginPath();
          ctx.ellipse(lx + kx, ly + 19 + ky, 3.2, 2.4, 0, 0, Math.PI * 2);
          ctx.fillStyle = col;
          ctx.fill();
          // Tiny pink toe bean
          ctx.beginPath();
          ctx.arc(lx + kx, ly + 19.5 + ky, 1.2, 0, Math.PI * 2);
          ctx.fillStyle = '#e890a4';
          ctx.fill();
        };
        drawDangleLeg(-6, 30, -3 + kick * 0.6, 0, '#0c090e');
        drawDangleLeg(6, 30, 3 - kick * 0.6, 1, furMid);

        // Stretched elongated dangling torso (classic long-cat physics)
        ctx.beginPath();
        ctx.ellipse(0, 21, 11.5, 19.5, 0, 0, Math.PI * 2);
        ctx.fillStyle = furDark;
        ctx.fill();
        ctx.lineWidth = 1.25;
        ctx.strokeStyle = rimGold;
        ctx.stroke();

        // Dangling front paws flailing cutely
        drawDangleLeg(-8, 10, -5 - kick * 0.5, -2, furMid);
        drawDangleLeg(8, 10, 5 + kick * 0.5, -2, furMid);

        // Crimson collar + swinging gold bell
        ctx.beginPath();
        ctx.moveTo(-9, 3);
        ctx.quadraticCurveTo(0, 8, 9, 3);
        ctx.lineWidth = 4.2;
        ctx.lineCap = 'round';
        ctx.strokeStyle = collarRed;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(swing * 6, 8.5, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = '#f2ce85';
        ctx.fill();

        // Slightly tilted startled/pouting head with wide round eyes
        ctx.save();
        ctx.translate(0, -6);
        ctx.rotate(-swing * 0.35 * r.facing);
        drawCatHead(ctx, sec, furDark, rimGold, earPink, false, true, r);
        ctx.restore();

        ctx.restore();
        ctx.restore();
        return;
      }

      if (isSleep) {
        // --- CURLED UP SLEEPING POSE ---
        // Curled furry body
        ctx.beginPath();
        ctx.ellipse(-2, -11, 25, 13.5 + breath * 0.45, 0, 0, Math.PI * 2);
        ctx.fillStyle = furDark;
        ctx.fill();
        ctx.lineWidth = 1.25;
        ctx.strokeStyle = rimGold;
        ctx.stroke();

        // Warm firelight top highlight on fur
        ctx.beginPath();
        ctx.ellipse(-6, -18, 14, 4.5, -0.1, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(240, 185, 110, 0.14)';
        ctx.fill();

        // Curled fluffy tail wrapped smoothly around front
        ctx.beginPath();
        ctx.moveTo(-22, -6);
        ctx.bezierCurveTo(-18, 5, 10, 6, 22, -4 + Math.sin(sec * 1.4) * 1.2);
        ctx.lineWidth = 7.5;
        ctx.lineCap = 'round';
        ctx.strokeStyle = furDark;
        ctx.stroke();
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = rimGold;
        ctx.stroke();

        // Resting head tucked gently on paws
        ctx.save();
        ctx.translate(13, -15 + breath * 0.3);
        // Ears
        for (const [ex, ey, tipX, tipY] of [[-7, -7, -11, -17], [4, -8, 9, -18]]) {
          ctx.beginPath();
          ctx.moveTo(ex, ey); ctx.lineTo(tipX, tipY); ctx.lineTo(ex + 6, ey + 2); ctx.closePath();
          ctx.fillStyle = furDark; ctx.fill();
          ctx.strokeStyle = rimGold; ctx.lineWidth = 1; ctx.stroke();
        }
        ctx.beginPath();
        ctx.ellipse(0, 0, 11.5, 10, 0.12, 0, Math.PI * 2);
        ctx.fillStyle = furDark; ctx.fill();
        ctx.strokeStyle = rimGold; ctx.lineWidth = 1.15; ctx.stroke();

        // Crimson collar + tiny gold bell peek
        ctx.beginPath();
        ctx.arc(-5, 7, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#e8c47e'; ctx.fill();

        // Closed peaceful eyes
        ctx.strokeStyle = '#e8c47e';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.arc(1, 0, 3, 0.2, Math.PI - 0.2); ctx.stroke();
        ctx.beginPath(); ctx.arc(8, 0, 2.8, 0.2, Math.PI - 0.2); ctx.stroke();
        ctx.restore();

        ctx.restore();
        return;
      }

      if (isMoving) {
        // --- REAL 4-LEGGED WALK / RUN GAIT ---
        const ph = r.gaitPhase;
        const stride = st === 'run' ? 12.5 : 8.5;
        const lift = st === 'run' ? 7.5 : 4.2;
        const bodyBob = Math.abs(Math.sin(ph)) * (st === 'run' ? -4.2 : -2.1);

        // Helper for articulated paw leg
        const drawLeg = (hipX, hipY, phaseOff, color) => {
          const s = Math.sin(ph + phaseOff);
          const c = Math.max(0, Math.cos(ph + phaseOff));
          const footX = hipX + s * stride;
          const footY = 0 - c * lift;
          const kneeX = (hipX + footX) * 0.5 + 2.5;
          const kneeY = (hipY + footY) * 0.5 - 1.5;
          ctx.beginPath();
          ctx.moveTo(hipX, hipY);
          ctx.quadraticCurveTo(kneeX, kneeY, footX, footY);
          ctx.lineWidth = 5.2;
          ctx.lineCap = 'round';
          ctx.strokeStyle = color;
          ctx.stroke();
          // Tiny paw pad tip
          ctx.beginPath();
          ctx.ellipse(footX + 1.5, footY, 3.2, 2.1, 0, 0, Math.PI * 2);
          ctx.fillStyle = color;
          ctx.fill();
        };

        // Far-side legs (back-left & front-left)
        drawLeg(-14, -15 + bodyBob, Math.PI, '#0c090e');
        drawLeg(12, -16 + bodyBob, 0, '#0c090e');

        // Dynamic S-curve flowing tail
        const tw = Math.sin(sec * 5.2) * 5;
        ctx.beginPath();
        ctx.moveTo(-20, -20 + bodyBob);
        ctx.bezierCurveTo(-33, -24 + bodyBob + tw * 0.4, -36, -38 + bodyBob - tw * 0.6, -27, -45 + bodyBob + tw);
        ctx.lineWidth = 5.4;
        ctx.lineCap = 'round';
        ctx.strokeStyle = furDark;
        ctx.stroke();
        ctx.lineWidth = 1.05;
        ctx.strokeStyle = rimGold;
        ctx.stroke();

        // Sleek feline torso
        ctx.beginPath();
        ctx.ellipse(-1, -20 + bodyBob, 21, 10.5, -0.04, 0, Math.PI * 2);
        ctx.fillStyle = furDark;
        ctx.fill();
        ctx.lineWidth = 1.25;
        ctx.strokeStyle = rimGold;
        ctx.stroke();

        // Near-side legs (diagonal feline gait)
        drawLeg(-12, -15 + bodyBob, 0, furMid);
        drawLeg(14, -16 + bodyBob, Math.PI, furMid);

        // Crimson collar + swinging gold bell
        ctx.beginPath();
        ctx.moveTo(11, -26 + bodyBob);
        ctx.quadraticCurveTo(17, -21 + bodyBob, 20, -24 + bodyBob);
        ctx.lineWidth = 3.8;
        ctx.strokeStyle = collarRed;
        ctx.stroke();
        const bellSwing = Math.sin(ph) * 2.2;
        ctx.beginPath();
        ctx.arc(19 + bellSwing, -19 + bodyBob, 3.1, 0, Math.PI * 2);
        ctx.fillStyle = '#f0cc82';
        ctx.fill();

        // Head looking forward with natural bob
        ctx.save();
        ctx.translate(20, -31 + bodyBob * 0.85);
        drawCatHead(ctx, sec, furDark, rimGold, earPink, false, false, r);
        ctx.restore();
      } else {
        // --- GRACEFUL SITTING / GROOM / LOVE / CURIOUS POSE ---
        const sway = isGroom ? Math.sin(sec * 5.8) * 0.06 : (isLove ? Math.sin(sec * 4.2) * 0.04 : 0);
        ctx.rotate(sway);

        // Expressive S-curve tail sweeping gently
        const tailWave = Math.sin(sec * (isLove ? 4.4 : 2.1)) * 7;
        ctx.beginPath();
        ctx.moveTo(-12, -6);
        ctx.bezierCurveTo(-28, -8 + tailWave * 0.3, -34, -28 + tailWave * 0.5, -22, -40 + tailWave * 0.7);
        ctx.lineWidth = 5.6;
        ctx.lineCap = 'round';
        ctx.strokeStyle = furDark;
        ctx.stroke();
        ctx.lineWidth = 1.1;
        ctx.strokeStyle = rimGold;
        ctx.stroke();

        // Graceful seated teardrop body (Jiji silhouette)
        ctx.beginPath();
        ctx.moveTo(-15, -2);
        ctx.bezierCurveTo(-18, -22, -10, -34 + breath * 0.4, 2, -34 + breath * 0.4);
        ctx.bezierCurveTo(14, -34 + breath * 0.4, 16, -16, 13, -2);
        ctx.quadraticCurveTo(0, 2, -15, -2);
        ctx.closePath();
        ctx.fillStyle = furDark;
        ctx.fill();
        ctx.lineWidth = 1.25;
        ctx.strokeStyle = rimGold;
        ctx.stroke();

        // Neat tucked front paws
        ctx.fillStyle = furMid;
        ctx.beginPath(); ctx.ellipse(4, -1.5, 4.2, 2.8, 0, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(11, -1.5, 4.2, 2.8, 0, 0, Math.PI * 2); ctx.fill();

        // Crimson collar + antique gold bell
        ctx.beginPath();
        ctx.moveTo(-8, -32 + breath * 0.4);
        ctx.quadraticCurveTo(3, -27 + breath * 0.4, 12, -32 + breath * 0.4);
        ctx.lineWidth = 4.2;
        ctx.lineCap = 'round';
        ctx.strokeStyle = collarRed;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(4, -26.5 + breath * 0.4, 3.4, 0, Math.PI * 2);
        ctx.fillStyle = '#f2ce85';
        ctx.fill();

        // Head with curious tilt / groom bob
        ctx.save();
        const headTilt = isCurious ? 0.18 : (isGroom ? -0.14 + Math.sin(sec * 6.5) * 0.08 : Math.sin(sec * 1.1) * 0.03);
        ctx.translate(3, -44 + breath * 0.5);
        ctx.rotate(headTilt);
        drawCatHead(ctx, sec, furDark, rimGold, earPink, isLove || isGroom, isCurious, r);

        // Grooming raised paw rubbing cheek!
        if (isGroom) {
          const py = Math.sin(sec * 6.5) * 3.5;
          ctx.beginPath();
          ctx.ellipse(9, 6 + py, 4.8, 3.8, -0.4, 0, Math.PI * 2);
          ctx.fillStyle = furMid;
          ctx.fill();
          ctx.strokeStyle = rimGold; ctx.lineWidth = 0.9; ctx.stroke();
          // Tiny pink toe bean
          ctx.beginPath(); ctx.arc(9, 6 + py, 1.6, 0, Math.PI * 2);
          ctx.fillStyle = '#e890a4'; ctx.fill();
        }
        ctx.restore();
      }

      ctx.restore();
    }

    function drawCatHead(ctx, sec, furDark, rimGold, earPink, happyClosedEyes, wideCurious, rig) {
      const r = rig || catRig;
      const twitch = r.earTwitch;
      // Left & Right pointed ears (tall expressive Ghibli ears)
      const ears = [
        { bx: -9, by: -6, tx: -13 - twitch * 3, ty: -23 + twitch * 2, ix: -2, iy: -11 },
        { bx: 3, by: -11, tx: 12 + twitch * 2, ty: -23, ix: 10, iy: -6 }
      ];
      ears.forEach(e => {
        ctx.beginPath();
        ctx.moveTo(e.bx, e.by); ctx.lineTo(e.tx, e.ty); ctx.lineTo(e.ix, e.iy); ctx.closePath();
        ctx.fillStyle = furDark; ctx.fill();
        ctx.lineWidth = 1.15; ctx.strokeStyle = rimGold; ctx.stroke();
        // Inner warm crimson-pink ear
        ctx.beginPath();
        ctx.moveTo((e.bx + e.ix) * 0.5 - 1.5, (e.by + e.iy) * 0.5);
        ctx.lineTo(e.tx * 0.86 + (e.bx + e.ix) * 0.07, e.ty * 0.82 + (e.by + e.iy) * 0.09);
        ctx.lineTo((e.bx + e.ix) * 0.5 + 2.2, (e.by + e.iy) * 0.5 + 1);
        ctx.closePath();
        ctx.fillStyle = earPink; ctx.fill();
      });

      // Head circle
      ctx.beginPath();
      ctx.ellipse(0, 0, 13.5, 11.8, 0, 0, Math.PI * 2);
      ctx.fillStyle = furDark;
      ctx.fill();
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = rimGold;
      ctx.stroke();

      // Delicate golden whiskers
      ctx.strokeStyle = 'rgba(219, 192, 142, 0.55)';
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(-11, 2); ctx.lineTo(-20, 0.5);
      ctx.moveTo(-11, 4.5); ctx.lineTo(-19, 6);
      ctx.moveTo(11, 2); ctx.lineTo(20, 0.5);
      ctx.moveTo(11, 4.5); ctx.lineTo(19, 6);
      ctx.stroke();

      // Expressive Amber-Gold Eyes (blink + mouse or room firefly tracking!)
      const blinkScale = Math.max(0.08, 1 - r.blinkProgress);
      const trackTarget = r.hasMouse
        ? { rx: r.mouseRx, ry: r.mouseRy }
        : (r.fireflyTarget && r.state !== 'sleep' && r.state !== 'love' ? r.fireflyTarget : null);
      const lookX = trackTarget ? clamp((trackTarget.rx - r.rx) * r.facing * 3.5, -1.6, 1.6) : 0;
      const lookY = trackTarget ? clamp((trackTarget.ry - r.ry) * 2.5, -1.0, 1.0) : 0;

      if (happyClosedEyes) {
        ctx.strokeStyle = '#f2ce85';
        ctx.lineWidth = 1.8;
        ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(-4.5, 0.5, 3.2, Math.PI + 0.3, -0.3); ctx.stroke();
        ctx.beginPath(); ctx.arc(5.5, 0.5, 3.2, Math.PI + 0.3, -0.3); ctx.stroke();
      } else {
        const er = wideCurious ? 3.9 : 3.4;
        [-4.6, 5.4].forEach(ex => {
          ctx.save();
          ctx.translate(ex, -0.5);
          ctx.scale(1, blinkScale);
          ctx.beginPath();
          ctx.ellipse(0, 0, er, er * 1.06, 0, 0, Math.PI * 2);
          ctx.fillStyle = '#f2cc78';
          ctx.fill();
          // Vertical feline pupil
          ctx.beginPath();
          ctx.ellipse(lookX * 0.55, lookY * 0.45, wideCurious ? 1.55 : 1.15, er * 0.78, 0, 0, Math.PI * 2);
          ctx.fillStyle = '#0d090e';
          ctx.fill();
          // Catchlight
          ctx.beginPath();
          ctx.arc(-1.0 + lookX * 0.3, -1.2 + lookY * 0.2, 0.95, 0, Math.PI * 2);
          ctx.fillStyle = '#fff9ee';
          ctx.fill();
          ctx.restore();
        });
      }

      // Tiny rose nose
      ctx.beginPath();
      ctx.moveTo(-1.1, 3.6); ctx.lineTo(2.1, 3.6); ctx.lineTo(0.5, 5.4); ctx.closePath();
      ctx.fillStyle = '#e895a8';
      ctx.fill();
    }


  /* === 3. ROAMING CAT ENGINE === */
  const roamCanvas = document.getElementById('roamingCatCanvas');
  const roamHitbox = document.getElementById('roamingCatHitbox');
  const roamBubble = document.getElementById('roamingCatBubble');
  const btnToggleRoam = document.getElementById('btnToggleRoamCat');
  const btnToggleSound = document.getElementById('btnToggleSound');

  if (!roamCanvas || !roamHitbox || !roamBubble) {
    window.NowNowRoamCat = { react: () => {}, playChime, playMeow };
    return;
  }

  const roamCtx = roamCanvas.getContext('2d');
  let catRoamEnabled = true;
  try { if (localStorage.getItem('nn_cat_roam') === '0') catRoamEnabled = false; } catch (e) {}
  let roamBubbleTimer = null;

  const roamCat = {
    x: Math.min(140, window.innerWidth * 0.25),
    y: Math.max(180, window.innerHeight - 64),
    tx: Math.min(window.innerWidth - 90, Math.max(220, window.innerWidth * 0.65)),
    ty: Math.max(180, window.innerHeight - 64),
    facing: 1,
    state: 'walk',
    stateTimer: 3.0,
    gaitPhase: 0,
    jumpTime: 0,
    blinkTimer: 2.8,
    blinkProgress: 0,
    earTwitch: 0,
    earTimer: 3.6,
    bellGlow: 0.35,
    hasMouse: false,
    mouseRx: 0.5,
    mouseRy: 0.5,
    rx: 0.5,
    ry: 0.5,
    pawPrints: [],
    isDragging: false,
    dragVx: 0,
    firefly: { active: false, x: 180, y: 320, phase: 0 }
  };
  catRig = roamCat;

  const defaultLines = [
    'Trẫm đi tuần coi có ai đang thức khuya tự đoán ý người thương không nè 🐾',
    'Đọc chậm thôi, không việc gì phải vội tự nhận lỗi về mình đâu 🌙',
    'Chạm nhẹ hoặc giữ bế trẫm đi chỗ khác xem, trẫm ngoan lắm không cào đâu 🐈‍⬛',
    'Đọc xong kéo xuống lật thử 1 lá bài chốt hạ với trẫm nha ✨',
    'Muốn biết mình thuộc nguyên mẫu nào thì qua Test Nội Tâm 32 bước nha 🔮'
  ];
  const ROAM_LINES = Array.isArray(window.NN_ARTICLE_CAT_LINES) && window.NN_ARTICLE_CAT_LINES.length
    ? window.NN_ARTICLE_CAT_LINES
    : defaultLines;
  let roamLineIdx = 0;

  function syncToggleUI() {
    roamCanvas.classList.toggle('is-hidden', !catRoamEnabled);
    roamHitbox.classList.toggle('is-hidden', !catRoamEnabled);
    if (!catRoamEnabled) {
      roamBubble.classList.remove('show');
      stopPurr();
    }
    if (btnToggleRoam) btnToggleRoam.textContent = catRoamEnabled ? '🐾 Mèo: Bật' : '🐾 Mèo: Tắt';
    if (btnToggleSound) {
      btnToggleSound.textContent = soundOn ? '🔊' : '🔇';
      btnToggleSound.setAttribute('aria-label', soundOn ? 'Tắt âm thanh mèo' : 'Bật âm thanh mèo');
    }
  }
  syncToggleUI();

  function positionRoamBubble() {
    const bw = roamBubble.offsetWidth || 250;
    const bx = clamp(roamCat.x, bw / 2 + 12, Math.max(bw / 2 + 12, window.innerWidth - bw / 2 - 12));
    const by = Math.max(92, roamCat.y - 68);
    roamBubble.style.left = bx.toFixed(1) + 'px';
    roamBubble.style.top = by.toFixed(1) + 'px';
  }

  function showRoamingCatBubble(text, ms = 4800) {
    if (!catRoamEnabled) return;
    roamBubble.innerHTML = '<b>🐾 Hoàng Thượng:</b> ' + text;
    roamBubble.classList.add('show');
    positionRoamBubble();
    clearTimeout(roamBubbleTimer);
    roamBubbleTimer = setTimeout(() => roamBubble.classList.remove('show'), ms);
  }

  function resizeRoamCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    roamCanvas.width = Math.floor(window.innerWidth * dpr);
    roamCanvas.height = Math.floor(window.innerHeight * dpr);
    roamCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    roamCat.x = clamp(roamCat.x, 42, Math.max(42, window.innerWidth - 42));
    roamCat.y = clamp(roamCat.y, 120, Math.max(120, window.innerHeight - 28));
  }
  resizeRoamCanvas();
  window.addEventListener('resize', resizeRoamCanvas);

  function pickNextRoamingWaypoint() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const onSideMargin = w >= 1040 && Math.random() < 0.55;
    if (onSideMargin) {
      const leftSide = Math.random() < 0.5;
      const sideSpace = Math.max(30, (w - 760) / 2 - 70);
      roamCat.tx = leftSide ? (54 + Math.random() * sideSpace) : (w - 54 - Math.random() * sideSpace);
      roamCat.ty = 150 + Math.random() * Math.max(80, h - 220);
    } else {
      roamCat.tx = 48 + Math.random() * Math.max(60, w - 96);
      roamCat.ty = h - 36 - Math.random() * 54;
    }
    const dist = Math.hypot(roamCat.tx - roamCat.x, roamCat.ty - roamCat.y);
    roamCat.state = dist > 260 && Math.random() < 0.45 ? 'run' : 'walk';
    roamCat.facing = roamCat.tx >= roamCat.x ? 1 : -1;
    roamCat.firefly = Math.random() < 0.35
      ? { active: true, x: roamCat.tx, y: roamCat.ty - 26, phase: Math.random() * 6 }
      : { active: false, x: 0, y: 0, phase: 0 };
  }

  function reactRoamCat(line, jump = true, withMeow = false) {
    if (!catRoamEnabled) return;
    roamCat.bellGlow = 1;
    roamCat.earTwitch = 1;
    if (jump) {
      roamCat.state = 'jump';
      roamCat.jumpTime = 0.01;
    } else {
      roamCat.state = 'love';
      roamCat.stateTimer = 3.0;
    }
    if (withMeow) playMeow();
    if (line) showRoamingCatBubble(line, 5200);
  }

  let dragStartX = 0, dragStartY = 0, dragMoved = false, activePointerId = null;
  roamHitbox.addEventListener('pointerdown', (e) => {
    if (!catRoamEnabled) return;
    activePointerId = e.pointerId;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragMoved = false;
    roamHitbox.setPointerCapture(e.pointerId);
  });
  roamHitbox.addEventListener('pointermove', (e) => {
    if (activePointerId !== e.pointerId) return;
    if (!dragMoved && Math.hypot(e.clientX - dragStartX, e.clientY - dragStartY) > 7) {
      dragMoved = true;
      roamCat.isDragging = true;
      roamCat.state = 'grabbed';
      roamHitbox.classList.add('is-dragging');
      startPurr();
      showRoamingCatBubble('Meowww~ Bế nhẹ tay thôi nha bạn 🐾', 2600);
    }
    if (dragMoved) {
      roamCat.dragVx = (e.clientX - roamCat.x) * 0.4;
      roamCat.x = clamp(e.clientX, 34, window.innerWidth - 34);
      roamCat.y = clamp(e.clientY + 24, 96, window.innerHeight - 20);
      positionRoamBubble();
    }
  });
  function finishDrag(e) {
    if (activePointerId !== e.pointerId) return;
    activePointerId = null;
    roamHitbox.classList.remove('is-dragging');
    stopPurr();
    if (dragMoved) {
      roamCat.isDragging = false;
      roamCat.state = 'idle';
      roamCat.stateTimer = 2.4;
    } else {
      const line = ROAM_LINES[roamLineIdx % ROAM_LINES.length];
      roamLineIdx++;
      reactRoamCat(line, true, true);
    }
  }
  roamHitbox.addEventListener('pointerup', finishDrag);
  roamHitbox.addEventListener('pointercancel', finishDrag);

  window.addEventListener('pointermove', (e) => {
    roamCat.hasMouse = true;
    roamCat.mouseRx = e.clientX / Math.max(1, window.innerWidth);
    roamCat.mouseRy = e.clientY / Math.max(1, window.innerHeight);
  }, { passive: true });

  if (btnToggleRoam) {
    btnToggleRoam.addEventListener('click', () => {
      catRoamEnabled = !catRoamEnabled;
      try { localStorage.setItem('nn_cat_roam', catRoamEnabled ? '1' : '0'); } catch (e) {}
      syncToggleUI();
    });
  }
  if (btnToggleSound) {
    btnToggleSound.addEventListener('click', () => {
      soundOn = !soundOn;
      try { localStorage.setItem('nn_sound_on', soundOn ? '1' : '0'); } catch (e) {}
      if (!soundOn) stopPurr();
      else playChime(740, 0.16);
      syncToggleUI();
    });
  }

  setTimeout(() => showRoamingCatBubble(ROAM_LINES[0], 4800), 1400);

  let lastTs = 0;
  let pawAccum = 0;
  function roamTick(ts) {
    const dt = Math.min(0.05, lastTs ? (ts - lastTs) / 1000 : 0.016);
    lastTs = ts;
    const sec = ts / 1000;

    if (catRoamEnabled) {
      roamCat.blinkTimer -= dt;
      if (roamCat.blinkTimer <= 0) {
        roamCat.blinkProgress = 1;
        roamCat.blinkTimer = 2.5 + Math.random() * 2.8;
      } else {
        roamCat.blinkProgress = Math.max(0, roamCat.blinkProgress - dt * 6);
      }
      roamCat.earTimer -= dt;
      if (roamCat.earTimer <= 0) {
        roamCat.earTwitch = 1;
        roamCat.earTimer = 3.5 + Math.random() * 4;
      } else {
        roamCat.earTwitch = Math.max(0, roamCat.earTwitch - dt * 4);
      }
      roamCat.bellGlow = Math.max(0.22, roamCat.bellGlow - dt * 0.7);

      if (!roamCat.isDragging) {
        if (roamCat.state === 'jump') {
          roamCat.jumpTime += dt;
          if (roamCat.jumpTime >= 0.62) {
            roamCat.state = 'love';
            roamCat.jumpTime = 0;
            roamCat.stateTimer = 2.6;
          }
        } else if (roamCat.state === 'walk' || roamCat.state === 'run') {
          const spd = roamCat.state === 'run' ? 148 : 74;
          const dx = roamCat.tx - roamCat.x;
          const dy = roamCat.ty - roamCat.y;
          const dist = Math.hypot(dx, dy);
          if (dist <= spd * dt + 2) {
            roamCat.x = roamCat.tx;
            roamCat.y = roamCat.ty;
            roamCat.firefly.active = false;
            const r = Math.random();
            roamCat.state = r < 0.36 ? 'groom' : (r < 0.64 ? 'curious' : 'idle');
            roamCat.stateTimer = 3.2 + Math.random() * 3.8;
            if (Math.random() < 0.42 && !roamBubble.classList.contains('show')) {
              showRoamingCatBubble(ROAM_LINES[roamLineIdx % ROAM_LINES.length], 4500);
              roamLineIdx++;
            }
          } else {
            const vx = (dx / dist) * spd * dt;
            const vy = (dy / dist) * spd * dt;
            roamCat.x += vx;
            roamCat.y += vy;
            roamCat.facing = dx >= 0 ? 1 : -1;
            roamCat.gaitPhase += dt * (roamCat.state === 'run' ? 14 : 8.5);
            pawAccum += Math.hypot(vx, vy);
            if (pawAccum > 26) {
              pawAccum = 0;
              roamCat.pawPrints.push({ x: roamCat.x, y: roamCat.y + 1, life: 1 });
              if (roamCat.pawPrints.length > 14) roamCat.pawPrints.shift();
            }
          }
        } else {
          roamCat.stateTimer -= dt;
          if (roamCat.stateTimer <= 0) pickNextRoamingWaypoint();
        }
      }

      roamCat.rx = roamCat.x / Math.max(1, window.innerWidth);
      roamCat.ry = roamCat.y / Math.max(1, window.innerHeight);

      roamCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      for (let i = roamCat.pawPrints.length - 1; i >= 0; i--) {
        const p = roamCat.pawPrints[i];
        p.life -= dt * 0.42;
        if (p.life <= 0) { roamCat.pawPrints.splice(i, 1); continue; }
        roamCtx.save();
        roamCtx.fillStyle = `rgba(219, 192, 142, ${(p.life * 0.38).toFixed(2)})`;
        roamCtx.beginPath();
        roamCtx.arc(p.x, p.y, 2.3, 0, Math.PI * 2);
        roamCtx.fill();
        roamCtx.restore();
      }

      if (roamCat.firefly.active) {
        roamCat.firefly.phase += dt * 4.5;
        const fx = roamCat.firefly.x + Math.cos(roamCat.firefly.phase) * 14;
        const fy = roamCat.firefly.y + Math.sin(roamCat.firefly.phase * 1.4) * 9;
        const g = roamCtx.createRadialGradient(fx, fy, 1, fx, fy, 12);
        g.addColorStop(0, 'rgba(255, 240, 185, 0.95)');
        g.addColorStop(1, 'rgba(255, 210, 120, 0)');
        roamCtx.fillStyle = g;
        roamCtx.beginPath(); roamCtx.arc(fx, fy, 12, 0, Math.PI * 2); roamCtx.fill();
      }

      const catScale = window.innerWidth <= 520 ? 0.88 : 1.02;
      drawArticulatedBlackCat(roamCtx, roamCat.x, roamCat.y, catScale, sec, roamCat);

      roamHitbox.style.left = roamCat.x.toFixed(1) + 'px';
      roamHitbox.style.top = roamCat.y.toFixed(1) + 'px';
      if (roamBubble.classList.contains('show')) positionRoamBubble();
    }
    requestAnimationFrame(roamTick);
  }
  requestAnimationFrame(roamTick);

  window.NowNowRoamCat = {
    react: reactRoamCat,
    playChime,
    playMeow
  };
})();
