export function msPerBeat(bpm: number): number {
  return bpm > 0 ? 60_000 / bpm : 500;
}

export function stepDurationMs(bpm: number, stepsPerBeat = 4): number {
  return msPerBeat(bpm) / Math.max(1, stepsPerBeat);
}
