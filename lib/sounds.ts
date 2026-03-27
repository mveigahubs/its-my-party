"use client";

function ctx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AC =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return null;
  return new AC();
}

/** Short 90s-style guitar-ish riff (plucked sine) */
export function playGuitarRiff90s() {
  const audio = ctx();
  if (!audio) return;
  void audio.resume();
  const notes = [196, 246.94, 293.66, 329.63];
  notes.forEach((freq, i) => {
    const o = audio.createOscillator();
    const g = audio.createGain();
    o.type = "triangle";
    const t0 = audio.currentTime + i * 0.08;
    o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.06, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.18);
    o.connect(g);
    g.connect(audio.destination);
    o.start(t0);
    o.stop(t0 + 0.2);
  });
}

/** Classic 8-bit coin / power-up */
export function play8BitCoin() {
  const audio = ctx();
  if (!audio) return;
  void audio.resume();
  const o = audio.createOscillator();
  const g = audio.createGain();
  o.type = "square";
  o.frequency.setValueAtTime(880, audio.currentTime);
  o.frequency.exponentialRampToValueAtTime(1760, audio.currentTime + 0.08);
  g.gain.setValueAtTime(0.0001, audio.currentTime);
  g.gain.exponentialRampToValueAtTime(0.08, audio.currentTime + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.15);
  o.connect(g);
  g.connect(audio.destination);
  o.start();
  o.stop(audio.currentTime + 0.16);
}

/** Sparkle / magic chime */
export function playSparkleChime() {
  const audio = ctx();
  if (!audio) return;
  void audio.resume();
  [1046.5, 1318.5, 1568].forEach((freq, i) => {
    const o = audio.createOscillator();
    const g = audio.createGain();
    o.type = "sine";
    const t0 = audio.currentTime + i * 0.045;
    o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.06, t0 + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.2);
    o.connect(g);
    g.connect(audio.destination);
    o.start(t0);
    o.stop(t0 + 0.22);
  });
}

/** Soft ocean + gull-ish tone */
export function playOceanWave() {
  const audio = ctx();
  if (!audio) return;
  void audio.resume();
  const o = audio.createOscillator();
  const g = audio.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(180, audio.currentTime);
  o.frequency.exponentialRampToValueAtTime(120, audio.currentTime + 0.4);
  g.gain.setValueAtTime(0.0001, audio.currentTime);
  g.gain.exponentialRampToValueAtTime(0.07, audio.currentTime + 0.05);
  g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.55);
  o.connect(g);
  g.connect(audio.destination);
  o.start();
  o.stop(audio.currentTime + 0.6);

  const o2 = audio.createOscillator();
  const g2 = audio.createGain();
  o2.type = "triangle";
  o2.frequency.setValueAtTime(1200, audio.currentTime + 0.05);
  g2.gain.setValueAtTime(0.0001, audio.currentTime + 0.05);
  g2.gain.exponentialRampToValueAtTime(0.03, audio.currentTime + 0.06);
  g2.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.2);
  o2.connect(g2);
  g2.connect(audio.destination);
  o2.start(audio.currentTime + 0.05);
  o2.stop(audio.currentTime + 0.22);
}

/** Cheery 8-bit style beep */
export function playTamagotchiBeep() {
  const audio = ctx();
  if (!audio) return;
  void audio.resume();
  const o = audio.createOscillator();
  const g = audio.createGain();
  o.type = "square";
  o.frequency.setValueAtTime(880, audio.currentTime);
  g.gain.setValueAtTime(0.0001, audio.currentTime);
  g.gain.exponentialRampToValueAtTime(0.07, audio.currentTime + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.11);
  o.connect(g);
  g.connect(audio.destination);
  o.start();
  o.stop(audio.currentTime + 0.12);
}
