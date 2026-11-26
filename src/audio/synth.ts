export function triggerCowbell(ctx: AudioContext, freq = 540, drive = 1.5): void {
  const now = ctx.currentTime;
  const o1 = ctx.createOscillator();
  const o2 = ctx.createOscillator();
  const gain = ctx.createGain();
  o1.type = "square";
  o2.type = "square";
  o1.frequency.value = freq;
  o2.frequency.value = freq * 1.5;

  gain.gain.setValueAtTime(0.18 * drive, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);

  o1.connect(gain);
  o2.connect(gain);
  gain.connect(ctx.destination);
  o1.start(now);
  o2.start(now);
  o1.stop(now + 0.19);
  o2.stop(now + 0.19);
}
