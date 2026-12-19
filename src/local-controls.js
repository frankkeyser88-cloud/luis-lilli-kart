// Two-player local controls: independent keyboard mappings and touch buttons.
export class LocalControls {
  constructor(root) {
    this.state = [this.blank(), this.blank()];
    this.root = root;
    this.keys = new Set();
    this.edges = [false, false];
    this._down = e => { if (!this.keys.has(e.code)) { if (e.code === 'KeyE') this.edges[0]=true; if (e.code === 'KeyO') this.edges[1]=true; } this.keys.add(e.code); };
    this._up = e => { this.keys.delete(e.code); };
    window.addEventListener('keydown', this._down);
    window.addEventListener('keyup', this._up);
    this._blur = () => {
      this.keys.clear();
      this.state = [this.blank(), this.blank()];
      this.edges = [false, false];
      if (this.el) this.el.querySelectorAll('.held').forEach((button) => button.classList.remove('held'));
    };
    window.addEventListener('blur', this._blur);
    this.el = document.createElement('div');
    this.el.className = 'local-controls';
    this.el.innerHTML = [0,1].map((p) => `
      <section class="touch-player touch-player-${p+1}" aria-label="Spieler ${p+1}">
        <div class="touch-steer">
          <button data-p="${p}" data-a="left" aria-label="Links">◀</button>
          <button data-p="${p}" data-a="right" aria-label="Rechts">▶</button>
        </div>
        <div class="touch-drive">
          <button data-p="${p}" data-a="item" aria-label="Gegenstand">★</button>
          <button data-p="${p}" data-a="drift" aria-label="Driften">↗</button>
          <button data-p="${p}" data-a="brake" aria-label="Bremsen">■</button>
          <button data-p="${p}" data-a="throttle" aria-label="Gas">GAS</button>
        </div>
      </section>`).join('') + '<button class="touch-pause" type="button" aria-label="Pause">Ⅱ</button>';
    root.appendChild(this.el);
    this.el.querySelector('.touch-pause').addEventListener('click', (e) => {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent('game:touch-pause'));
    });
    this.el.querySelectorAll('.touch-player button').forEach(btn => {
      const p=Number(btn.dataset.p), a=btn.dataset.a;
      const on=e=>{
        e.preventDefault();
        if (btn.setPointerCapture && e.pointerId !== undefined) {
          try { btn.setPointerCapture(e.pointerId); } catch (_) {}
        }
        if(a==='item') this.edges[p]=true; else this.state[p][a]=true;
        btn.classList.add('held');
      };
      const off=e=>{
        if (e && e.preventDefault) e.preventDefault();
        if(a!=='item') this.state[p][a]=false;
        btn.classList.remove('held');
      };
      btn.addEventListener('pointerdown',on);
      ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>btn.addEventListener(ev,off));
    });
  }
  blank(){return {left:false,right:false,throttle:false,brake:false,drift:false,item:false};}
  getInput(p) {
    const s=this.state[p], k=this.keys;
    const p1=p===0;
    const left=s.left || (p1 ? k.has('ArrowLeft')||k.has('KeyA') : k.has('KeyJ'));
    const right=s.right || (p1 ? k.has('ArrowRight')||k.has('KeyD') : k.has('KeyL'));
    const throttle=s.throttle || (p1 ? k.has('ArrowUp')||k.has('KeyW') : k.has('KeyI'));
    const brake=s.brake || (p1 ? k.has('ArrowDown')||k.has('KeyS') : k.has('KeyK'));
    const drift=s.drift || (p1 ? k.has('Space')||k.has('ShiftRight') : k.has('KeyU'));
    const item=this.edges[p];
    this.edges[p]=false;
    return {throttle:throttle?1:0,brake:brake?1:0,steer:(right?1:0)-(left?1:0),drift,item,lookBack:false};
  }
  show(on){this.el.classList.toggle('visible',!!on);}
  dispose(){window.removeEventListener('keydown',this._down);window.removeEventListener('keyup',this._up);window.removeEventListener('blur',this._blur);this.el.remove();}
}
