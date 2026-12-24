// Gom âm thanh micro thành từng khối 100 ms, PCM 16 bit, 16 kHz như Gemini cần, từ bất kỳ tần số nào của máy.
registerProcessor("mic", class extends AudioWorkletProcessor {
  constructor() {
    super();
    this.buf = new Int16Array(1600);
    this.n = this.sum = this.count = this.phase = 0;
    this.step = 16000 / sampleRate;
  }
  process([input]) {
    for (const x of input[0] ?? []) {
      this.sum += x;
      this.count++;
      this.phase += this.step;
      if (this.phase < 1) continue;
      this.phase -= 1;
      this.buf[this.n++] = Math.max(-1, Math.min(1, this.sum / this.count)) * 32767;
      this.sum = this.count = 0;
      if (this.n === this.buf.length) {
        this.port.postMessage(this.buf.slice().buffer);
        this.n = 0;
      }
    }
    return true;
  }
});
