(function () {
  const card = document.getElementById("card");
  const tiltHint = document.getElementById("tiltHint");
  if (!card || !tiltHint) return;

  const STORAGE_KEY = "card-tilt-enabled";
  let tiltEnabled = localStorage.getItem(STORAGE_KEY) !== "0";

  function syncHint() {
    tiltHint.classList.toggle("is-active", tiltEnabled);
    tiltHint.querySelector(".card__tilt-hint-text").textContent = tiltEnabled
      ? "기울이기 켜짐 (탭하여 끄기)"
      : "기울이기 꺼짐 (탭하여 켜기)";
  }

  function setTilt(on) {
    tiltEnabled = on;
    localStorage.setItem(STORAGE_KEY, on ? "1" : "0");
    card.classList.toggle("tilt-on", on);
    if (!on) {
      card.style.transform = "";
    }
    syncHint();
  }

  syncHint();
  card.classList.toggle("tilt-on", tiltEnabled);

  tiltHint.addEventListener("click", () => setTilt(!tiltEnabled));

  const maxTilt = 12;

  function onMove(e) {
    if (!tiltEnabled) return;
    const rect = card.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const x = (e.clientX - cx) / (rect.width / 2);
    const y = (e.clientY - cy) / (rect.height / 2);
    const rx = Math.max(-1, Math.min(1, y)) * -maxTilt;
    const ry = Math.max(-1, Math.min(1, x)) * maxTilt;
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  }

  function onLeave() {
    if (!tiltEnabled) return;
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  }

  card.addEventListener("mousemove", onMove);
  card.addEventListener("mouseleave", onLeave);

  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  function applyMotionPreference() {
    if (mq.matches) {
      setTilt(false);
      tiltHint.setAttribute("disabled", "");
      tiltHint.style.opacity = "0.5";
    } else {
      tiltHint.removeAttribute("disabled");
      tiltHint.style.opacity = "";
    }
  }
  mq.addEventListener("change", applyMotionPreference);
  applyMotionPreference();
})();
