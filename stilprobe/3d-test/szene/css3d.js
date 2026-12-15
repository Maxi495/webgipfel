// Fassung CSS-3D: Die Geräte sind HTML-Elemente mit 3D-Transformationen. JavaScript setzt nur drei Werte.
// Schnittstelle wie alle Fassungen: erstelleSzene(buehne) -> { starten, anhalten, abbauen }
import { steuerung } from './kern.js';

export function erstelleSzene(buehne) {
  const gruppe = buehne.querySelector('.szene__gruppe');
  let erstes = true;
  const zeichne = h => {
    gruppe.style.setProperty('--dgx', h.dgx.toFixed(3));
    gruppe.style.setProperty('--dgy', h.dgy.toFixed(3));
    gruppe.style.setProperty('--spreizung', h.spreizung.toFixed(4));
    if (erstes) { erstes = false; requestAnimationFrame(() => performance.mark('szene-live')); }
  };
  const steuer = steuerung(buehne, zeichne);
  return {
    starten: steuer.starten,
    anhalten: steuer.anhalten,
    abbauen() {
      steuer.abbauen();
      for (const n of ['--dgx', '--dgy', '--spreizung']) gruppe.style.removeProperty(n);
    },
  };
}
