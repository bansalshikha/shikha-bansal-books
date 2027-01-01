/**
 * Interactive Coloring Engine
 * Touch + mouse support for toddler coloring pages
 */
class ColoringEngine {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.bgCanvas = document.createElement('canvas');   // Background image layer
    this.drawCanvas = document.createElement('canvas');  // Drawing layer
    this.bgCtx = this.bgCanvas.getContext('2d');
    this.drawCtx = this.drawCanvas.getContext('2d');

    this.bgCanvas.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;';
    this.drawCanvas.style.cssText = 'position:absolute;top:0;left:0;width:100%;height:100%;';
    this.container.appendChild(this.bgCanvas);
    this.container.appendChild(this.drawCanvas);

    this.isDrawing = false;
    this.color = '#E53935';
    this.brushSize = 12;
    this.tool = 'brush'; // brush | eraser
    this.history = [];
    this.historyIndex = -1;
    this.maxHistory = 30;

    this._bindEvents();
  }

  loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        // Set canvas resolution to image size (or max 1600 for performance)
        const maxDim = Math.min(Math.max(img.width, img.height), 1600);
        const scale = maxDim / Math.max(img.width, img.height);
        const w = Math.round(img.width * scale);
        const h = Math.round(img.height * scale);

        this.bgCanvas.width = w;
        this.bgCanvas.height = h;
        this.drawCanvas.width = w;
        this.drawCanvas.height = h;

        this.bgCtx.drawImage(img, 0, 0, w, h);
        this.drawCtx.clearRect(0, 0, w, h);
        this.history = [];
        this.historyIndex = -1;
        this._saveState();
        resolve();
      };
      img.onerror = reject;
      img.src = src;
    });
  }

  setColor(c) { this.color = c; this.tool = 'brush'; }
  setBrushSize(s) { this.brushSize = s; }
  setTool(t) { this.tool = t; }

  undo() {
    if (this.historyIndex > 0) {
      this.historyIndex--;
      this._restoreState(this.historyIndex);
    }
  }

  redo() {
    if (this.historyIndex < this.history.length - 1) {
      this.historyIndex++;
      this._restoreState(this.historyIndex);
    }
  }

  clear() {
    this.drawCtx.clearRect(0, 0, this.drawCanvas.width, this.drawCanvas.height);
    this._saveState();
  }

  save() {
    // Merge both canvases into one for download
    const merged = document.createElement('canvas');
    merged.width = this.bgCanvas.width;
    merged.height = this.bgCanvas.height;
    const ctx = merged.getContext('2d');
    ctx.drawImage(this.bgCanvas, 0, 0);
    ctx.drawImage(this.drawCanvas, 0, 0);
    const link = document.createElement('a');
    link.download = 'my-coloring.png';
    link.href = merged.toDataURL('image/png');
    link.click();
  }

  // --- Private methods ---

  _getPos(e) {
    const rect = this.drawCanvas.getBoundingClientRect();
    const scaleX = this.drawCanvas.width / rect.width;
    const scaleY = this.drawCanvas.height / rect.height;
    let clientX, clientY;
    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  }

  _startDraw(e) {
    e.preventDefault();
    this.isDrawing = true;
    const pos = this._getPos(e);
    this.drawCtx.beginPath();
    this.drawCtx.moveTo(pos.x, pos.y);
  }

  _draw(e) {
    if (!this.isDrawing) return;
    e.preventDefault();
    const pos = this._getPos(e);
    const ctx = this.drawCtx;

    ctx.lineWidth = this.brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    if (this.tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = 'rgba(0,0,0,1)';
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = this.color;
    }

    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
  }

  _endDraw(e) {
    if (!this.isDrawing) return;
    this.isDrawing = false;
    this.drawCtx.beginPath();
    this._saveState();
  }

  _saveState() {
    // Remove any redo states beyond current
    this.history = this.history.slice(0, this.historyIndex + 1);
    const data = this.drawCtx.getImageData(0, 0, this.drawCanvas.width, this.drawCanvas.height);
    this.history.push(data);
    if (this.history.length > this.maxHistory) this.history.shift();
    this.historyIndex = this.history.length - 1;
  }

  _restoreState(idx) {
    this.drawCtx.putImageData(this.history[idx], 0, 0);
  }

  _bindEvents() {
    const c = this.drawCanvas;
    // Mouse
    c.addEventListener('mousedown', e => this._startDraw(e));
    c.addEventListener('mousemove', e => this._draw(e));
    c.addEventListener('mouseup', e => this._endDraw(e));
    c.addEventListener('mouseleave', e => this._endDraw(e));
    // Touch
    c.addEventListener('touchstart', e => this._startDraw(e), { passive: false });
    c.addEventListener('touchmove', e => this._draw(e), { passive: false });
    c.addEventListener('touchend', e => this._endDraw(e));
    c.addEventListener('touchcancel', e => this._endDraw(e));
  }
}
