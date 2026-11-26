import { triggerCowbell } from "./audio/synth";

export function mountApp(root: HTMLElement): void {
  const steps = Array.from({ length: 16 }, (_, i) => i % 2 === 0);
  let ctx: AudioContext | null = null;
  let playing = false;
  let step = 0;

  root.innerHTML = `
    <div style="padding:24px;max-width:640px;margin:0 auto;">
      <h1 style="margin:0 0 12px;font-size:20px;">Phonk Cowbell Synth</h1>
      <div style="display:flex;gap:12px;margin-bottom:14px;">
        <button id="play-btn" type="button">Play</button>
        <label style="font-size:12px;">BPM <input id="bpm" type="number" value="130" min="70" max="180" style="width:60px;"></label>
      </div>
      <div id="grid" style="display:grid;grid-template-columns:repeat(8,1fr);gap:6px;"></div>
    </div>
  `;

  const grid = root.querySelector<HTMLElement>("#grid")!;
  const bpmIn = root.querySelector<HTMLInputElement>("#bpm")!;
  const playBtn = root.querySelector<HTMLButtonElement>("#play-btn")!;

  const renderGrid = () => {
    grid.innerHTML = "";
    steps.forEach((on, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = String(idx + 1);
      b.style.padding = "10px";
      b.style.background = on ? "#f43f5e" : "#27272a";
      b.style.color = "#fff";
      b.style.border = "none";
      b.style.borderRadius = "6px";
      b.onclick = () => { steps[idx] = !steps[idx]; renderGrid(); };
      grid.appendChild(b);
    });
  };
  renderGrid();

  let timer: number | undefined;
  playBtn.onclick = () => {
    if (!ctx) ctx = new AudioContext();
    playing = !playing;
    playBtn.textContent = playing ? "Stop" : "Play";
    if (playing) {
      const ms = (60 / Number(bpmIn.value) / 4) * 1000;
      timer = window.setInterval(() => {
        if (steps[step] && ctx) triggerCowbell(ctx);
        step = (step + 1) % 16;
      }, ms);
    } else if (timer) {
      clearInterval(timer);
    }
  };
}
