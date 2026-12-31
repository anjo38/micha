(() => {
  "use strict";

  const PORTRAITS = [
    {
      id: "anime",
      short: "Anime Lanterns",
      title: "Twilight Sky Lanterns",
      tag: "Anime Cinema",
      src: "./portraits/01-anime-lanterns.jpg",
      caption:
        '"Even in a painted anime twilight, we are still looking up at the same warm lanterns—never letting go of each other\'s warmth."',
      description:
        "A Makoto Shinkai & Studio Ghibli-inspired twilight sky glowing with floating lanterns, Milky Way starlight, and drifting winter embers."
    },
    {
      id: "oil",
      short: "Classic Oil",
      title: "Golden-Hour Canvas",
      tag: "Fine Art Oil",
      src: "./portraits/02-classic-oil-painting.jpg",
      caption:
        '"Some moments deserve brushstrokes that outlast the seasons—warm amber candlelight and timeless romance."',
      description:
        "Museum-textured linen oil painting with rich impasto strokes and warm golden-hour bokeh spheres illuminating your smiles."
    },
    {
      id: "watercolor",
      short: "Watercolor & Gold",
      title: "Rose & Champagne Gold",
      tag: "Storybook Wash",
      src: "./portraits/03-watercolor-gold-leaf.jpg",
      caption:
        '"Soft blush, winter evergreens, and flecks of gold leaf—because every quiet minute with you feels like poetry."',
      description:
        "Delicate cold-press watercolor washes of rose, twilight blue, and honey gold framed by botanical sprigs and shimmering gold dust."
    },
    {
      id: "cinema3d",
      short: "3D Animated",
      title: "Snowy Village Magic",
      tag: "3D Feature Still",
      src: "./portraits/04-3d-animated-cinema.jpg",
      caption:
        '"If our story were an animated movie, this would be the frame right before the happiest montage begins."',
      description:
        "Charming stylized 3D animated cinema still set along a snowy fairy-lit street with cozy textures and sparkling eyes."
    },
    {
      id: "aurora",
      short: "Aurora Night",
      title: "Beneath the Northern Lights",
      tag: "Magical Realism",
      src: "./portraits/05-aurora-stargazing.jpg",
      caption:
        '"Even when emerald and rose auroras dance across the sky, my favorite view is still the smile right beside me."',
      description:
        "Star-filled northern sky where emerald, violet, and rose-gold aurora ribbons drift above snowflakes catching golden light."
    },
    {
      id: "film35",
      short: "35mm Film",
      title: "Kodak Portra Winter Walk",
      tag: "35mm Analog",
      src: "./portraits/06-kodak-35mm-film.jpg",
      caption:
        '"Bringing the sketch to life as if someone caught our candid laughter on a snowy roll of 35mm film."',
      description:
        "Authentic nostalgic Kodak Portra 400 analog film look with creamy golden holiday bokeh and soft natural snowfall."
    }
  ];

  const ORIGINAL_PORTRAIT = {
    id: "original",
    short: "Original Sketch",
    title: "Where Every Universe Begins",
    tag: "Original Pencil Sketch",
    src: "./portraits/00-original-sketch.jpg",
    caption: '"The beloved sketch that started this entire universe for Tuttu."',
    description: "Our original snowy graphite & golden-bokeh sketch portrait."
  };

  const TRUTHS = [
    "Your smile has a way of turning an ordinary day into my favorite memory.",
    "Even in silence, just standing next to you feels peaceful and complete.",
    "The way your eyes light up when you're happy is endlessly contagious.",
    "You bring warmth to every room—and even to a snowy sketch.",
    "Every little detail about you, from your laugh to your kindness, stays with me.",
    "With you, small moments—coffee, walks, late talks—beat every grand plan.",
    "You inspire me to be softer, braver, and infinitely more thoughtful.",
    "No matter how busy life gets, checking on you is always the best part of my day.",
    "You look breathtaking in cozy sweaters, festive nights, and everyday mornings alike.",
    "My favorite conversations are the random ones that start with no plan at all.",
    "I notice and appreciate the quiet love and care you put into everything.",
    "If I had to pick again in every single universe, I would still pick you, Tuttu."
  ];

  const PROMISES = [
    "I promise to always listen closely—to your dreams, your rants, and your quiet moods.",
    "I promise to never stop trying to surprise you and make you smile.",
    "I promise to celebrate your wins louder than anyone else in the room.",
    "I promise to hold your hand gently on hard days and laugh loudly with you on good ones.",
    "I promise to keep making time for cozy dates, walks, and late-night memories.",
    "I promise to protect your peace, respect your heart, and cherish your trust.",
    "I promise that wherever we look up next, you'll never have to stand under the sky alone."
  ];

  const VOUCHERS = [
    {
      id: "v-forehead-kiss",
      code: "NO. 01",
      title: "Forehead Kiss",
      desc: "Soft, lingering, and guaranteed to make everything feel calm and safe right away."
    },
    {
      id: "v-hug",
      code: "NO. 02",
      title: "Hug",
      desc: "A long, warm, zero-rush hug—the kind where neither of us lets go first."
    },
    {
      id: "v-cuddle",
      code: "NO. 03",
      title: "Cuddle",
      desc: "Maximum coziness, tucked in close together for as long as Tuttu wants."
    },
    {
      id: "v-love-bite",
      code: "NO. 04",
      title: "Love Bite",
      desc: "One playful, affectionate love bite—redeemable whenever you're feeling extra cute."
    },
    {
      id: "v-chocolates",
      code: "NO. 05",
      title: "Chocolates",
      desc: "Your favorite chocolates delivered straight to you, no special occasion needed."
    },
    {
      id: "v-anything-else",
      code: "NO. 06",
      title: "Anything Else",
      desc: "Wildcard voucher: whatever else Tuttu wishes for next, it is already an automatic yes."
    }
  ];

  // --- Synthesized Web Audio Music Box ---
  class MusicBoxAudio {
    constructor() {
      this.ctx = null;
      this.isPlaying = false;
      this.timer = null;
      this.step = 0;
      // Gentle pentatonic romantic melody (Hz)
      this.melody = [
        523.25, 659.25, 783.99, 987.77, 783.99, 659.25,
        587.33, 659.25, 783.99, 1046.5, 987.77, 783.99,
        440.0, 523.25, 659.25, 783.99, 659.25, 523.25,
        392.0, 493.88, 587.33, 783.99, 659.25, 523.25
      ];
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (AudioCtx) this.ctx = new AudioCtx();
      }
      if (this.ctx && this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
    }

    playTone(freq, duration = 0.85, gainVal = 0.045) {
      this.ensureContext();
      if (!this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const harm = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      harm.type = "triangle";
      harm.frequency.setValueAtTime(freq * 2, now);

      const harmGain = this.ctx.createGain();
      harmGain.gain.setValueAtTime(0.18, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      osc.connect(gain);
      harm.connect(harmGain);
      harmGain.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      harm.start(now);
      osc.stop(now + duration + 0.04);
      harm.stop(now + duration + 0.04);
    }

    start() {
      if (this.isPlaying) return;
      this.ensureContext();
      this.isPlaying = true;
      const tick = () => {
        if (!this.isPlaying) return;
        const note = this.melody[this.step % this.melody.length];
        this.playTone(note, 1.15, 0.04);
        this.step++;
        this.timer = setTimeout(tick, 540);
      };
      tick();
    }

    stop() {
      this.isPlaying = false;
      if (this.timer) clearTimeout(this.timer);
      this.timer = null;
    }

    toggle() {
      if (this.isPlaying) this.stop();
      else this.start();
      return this.isPlaying;
    }
  }

  const audio = new MusicBoxAudio();

  // --- Ambient Canvas (Snow, Warm Bokeh, Sparkles) ---
  function initAtmosphere() {
    const canvas = document.getElementById("atmosphere-canvas");
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", resize);

    const snow = Array.from({ length: 75 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 2.1 + 0.7,
      vy: Math.random() * 0.55 + 0.25,
      vx: (Math.random() - 0.5) * 0.35,
      a: Math.random() * 0.55 + 0.25
    }));

    const bokeh = Array.from({ length: 14 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 48 + 24,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.14,
      hue: Math.random() > 0.28 ? "246, 206, 126" : "242, 188, 201",
      a: Math.random() * 0.065 + 0.025
    }));

    const sparks = [];

    window.spawnSparks = (x, y, count = 24) => {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = Math.random() * 3.8 + 1.1;
        sparks.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 0.8,
          r: Math.random() * 2.8 + 1.2,
          life: 1,
          decay: Math.random() * 0.02 + 0.015,
          color: Math.random() > 0.3 ? "246, 213, 142" : "242, 188, 201"
        });
      }
    };

    let lastTrail = 0;
    window.addEventListener("pointermove", (e) => {
      const now = performance.now();
      if (now - lastTrail > 38) {
        lastTrail = now;
        sparks.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 0.8,
          vy: -Math.random() * 0.8 - 0.2,
          r: Math.random() * 2 + 0.9,
          life: 0.75,
          decay: 0.025,
          color: "246, 213, 142"
        });
      }
    });

    function frame() {
      ctx.clearRect(0, 0, w, h);

      for (const b of bokeh) {
        b.x += b.vx;
        b.y += b.vy;
        if (b.x < -80) b.x = w + 80;
        if (b.x > w + 80) b.x = -80;
        if (b.y < -80) b.y = h + 80;
        if (b.y > h + 80) b.y = -80;

        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, `rgba(${b.hue}, ${b.a})`);
        g.addColorStop(1, `rgba(${b.hue}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const s of snow) {
        s.x += s.vx + Math.sin(s.y * 0.01) * 0.2;
        s.y += s.vy;
        if (s.y > h + 6) {
          s.y = -6;
          s.x = Math.random() * w;
        }
        if (s.x > w + 6) s.x = -6;
        if (s.x < -6) s.x = w + 6;

        ctx.fillStyle = `rgba(255, 248, 236, ${s.a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.vy += 0.04;
        sp.life -= sp.decay;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(${sp.color}, ${sp.life})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }

  // --- Envelope Opening & Top Nav Controls ---
  function initIntroAndNav() {
    const overlay = document.getElementById("envelope-overlay");
    const openBtn = document.getElementById("open-gift-btn");
    const sealBtn = document.getElementById("wax-seal-btn");
    const musicBtn = document.getElementById("music-toggle");
    const burstBtn = document.getElementById("sparkle-burst-btn");

    const syncMusicBtn = (playing) => {
      musicBtn.classList.toggle("is-playing", playing);
      musicBtn.setAttribute("aria-pressed", String(playing));
      musicBtn.textContent = playing ? "♪ Playing" : "♪ Music Box";
    };

    const openGift = (e) => {
      overlay.classList.add("is-hidden");
      if (e) {
        const rect = e.currentTarget.getBoundingClientRect();
        window.spawnSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, 42);
      }
      audio.start();
      syncMusicBtn(true);
    };

    openBtn.addEventListener("click", openGift);
    sealBtn.addEventListener("click", openGift);

    musicBtn.addEventListener("click", () => {
      const playing = audio.toggle();
      syncMusicBtn(playing);
    });

    burstBtn.addEventListener("click", (e) => {
      const rect = e.currentTarget.getBoundingClientRect();
      window.spawnSparks(rect.left + rect.width / 2, rect.top + 40, 48);
      audio.playTone(783.99, 0.7, 0.05);
      setTimeout(() => audio.playTone(1046.5, 0.9, 0.05), 110);
    });
  }

  // --- Portrait Multiverse + Split Slider + Gallery + Lightbox ---
  function initMultiverse() {
    const viewport = document.getElementById("compare-viewport");
    const afterLayer = document.getElementById("compare-after-layer");
    const afterImg = document.getElementById("compare-after-img");
    const divider = document.getElementById("compare-divider");
    const styleLabel = document.getElementById("compare-style-label");
    const titleEl = document.getElementById("compare-title");
    const captionEl = document.getElementById("compare-caption");
    const downloadBtn = document.getElementById("compare-download-btn");
    const openLbBtn = document.getElementById("compare-open-lightbox");
    const selector = document.getElementById("style-selector");
    const galleryGrid = document.getElementById("gallery-grid");

    let activePortrait = PORTRAITS[0];
    let splitPct = 52;

    const updateSplit = (pct) => {
      splitPct = Math.max(4, Math.min(96, pct));
      afterLayer.style.clipPath = `inset(0 0 0 ${splitPct}%)`;
      divider.style.left = `${splitPct}%`;
    };
    updateSplit(splitPct);

    let dragging = false;
    const pointerToPct = (clientX) => {
      const rect = viewport.getBoundingClientRect();
      return ((clientX - rect.left) / rect.width) * 100;
    };

    viewport.addEventListener("pointerdown", (e) => {
      dragging = true;
      viewport.setPointerCapture(e.pointerId);
      updateSplit(pointerToPct(e.clientX));
    });
    viewport.addEventListener("pointermove", (e) => {
      if (dragging) updateSplit(pointerToPct(e.clientX));
    });
    viewport.addEventListener("pointerup", () => {
      dragging = false;
    });

    const selectStyle = (item) => {
      activePortrait = item;
      afterImg.src = item.src;
      afterImg.alt = item.title;
      styleLabel.textContent = item.short;
      titleEl.textContent = item.title;
      captionEl.textContent = item.caption;
      downloadBtn.href = item.src;
      downloadBtn.setAttribute("download", `tuttu-${item.id}.jpg`);
      selector.querySelectorAll(".style-chip").forEach((chip) => {
        chip.classList.toggle("active", chip.dataset.id === item.id);
      });
    };

    PORTRAITS.forEach((p, idx) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = `style-chip${idx === 0 ? " active" : ""}`;
      chip.dataset.id = p.id;
      chip.innerHTML = `<strong>${p.short}</strong><span>${p.tag}</span>`;
      chip.addEventListener("click", () => selectStyle(p));
      selector.appendChild(chip);

      const card = document.createElement("article");
      card.className = "art-card";
      card.innerHTML = `
        <div class="art-thumb">
          <img src="${p.src}" alt="${p.title} portrait" loading="lazy" />
          <span class="art-tag">${p.tag}</span>
        </div>
        <div class="art-body">
          <h3>${p.title}</h3>
          <p>${p.description}</p>
          <div class="art-actions">
            <button type="button" class="text-btn js-open-lb">Inspect ✦</button>
            <button type="button" class="text-btn js-compare">Compare with Sketch ⇄</button>
            <a class="text-btn" href="${p.src}" download="tuttu-${p.id}.jpg">Save ↓</a>
          </div>
        </div>
      `;
      card.querySelector(".art-thumb").addEventListener("click", () => openLightbox(p));
      card.querySelector(".js-open-lb").addEventListener("click", () => openLightbox(p));
      card.querySelector(".js-compare").addEventListener("click", () => {
        selectStyle(p);
        document.getElementById("compare-viewport").scrollIntoView({ behavior: "smooth", block: "center" });
      });
      galleryGrid.appendChild(card);
    });

    // Lightbox logic
    const lb = document.getElementById("lightbox");
    const lbClose = document.getElementById("lb-close");
    const lbImg = document.getElementById("lb-img");
    const lbTag = document.getElementById("lb-tag");
    const lbTitle = document.getElementById("lb-title");
    const lbDesc = document.getElementById("lb-desc");
    const lbDownload = document.getElementById("lb-download");
    const lbUseStudio = document.getElementById("lb-use-studio");
    let currentLbItem = PORTRAITS[0];

    function openLightbox(item) {
      currentLbItem = item;
      lbImg.src = item.src;
      lbImg.alt = item.title;
      lbTag.textContent = item.tag;
      lbTitle.textContent = item.title;
      lbDesc.textContent = `${item.description} — ${item.caption}`;
      lbDownload.href = item.src;
      lbDownload.setAttribute("download", `tuttu-${item.id}.jpg`);
      lb.classList.add("is-open");
    }

    openLbBtn.addEventListener("click", () => openLightbox(activePortrait));
    lbClose.addEventListener("click", () => lb.classList.remove("is-open"));
    lb.addEventListener("click", (e) => {
      if (e.target === lb) lb.classList.remove("is-open");
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") lb.classList.remove("is-open");
    });

    lbUseStudio.addEventListener("click", () => {
      const studioSelect = document.getElementById("studio-portrait");
      studioSelect.value = currentLbItem.src;
      studioSelect.dispatchEvent(new Event("change"));
      lb.classList.remove("is-open");
      document.getElementById("studio").scrollIntoView({ behavior: "smooth" });
    });
  }

  // --- Literary Tabs, Typewriter & Flip Cards ---
  function initWordsSection() {
    const tabBtns = document.querySelectorAll(".tab-pill");
    const panels = document.querySelectorAll(".tab-panel");

    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.tab;
        tabBtns.forEach((b) => {
          const on = b === btn;
          b.classList.toggle("active", on);
          b.setAttribute("aria-selected", String(on));
        });
        panels.forEach((p) => p.classList.toggle("active", p.id === target));
      });
    });

    // Typewriter replay
    const letterBody = document.getElementById("letter-body");
    const originalParagraphs = Array.from(letterBody.querySelectorAll("p")).map((p) => p.textContent);
    const typeBtn = document.getElementById("typewriter-btn");
    let typingTimer = null;

    typeBtn.addEventListener("click", () => {
      if (typingTimer) clearTimeout(typingTimer);
      letterBody.innerHTML = "";
      let pIdx = 0;
      let cIdx = 0;
      let currentP = document.createElement("p");
      letterBody.appendChild(currentP);

      const step = () => {
        if (pIdx >= originalParagraphs.length) return;
        const text = originalParagraphs[pIdx];
        currentP.textContent = text.slice(0, cIdx + 1);
        cIdx++;
        if (cIdx >= text.length) {
          pIdx++;
          cIdx = 0;
          if (pIdx < originalParagraphs.length) {
            currentP = document.createElement("p");
            letterBody.appendChild(currentP);
          }
        }
        typingTimer = setTimeout(step, 18);
      };
      step();
    });

    // 12 Flip Cards
    const flipGrid = document.getElementById("flip-grid");
    const flipAllBtn = document.getElementById("flip-all-btn");

    TRUTHS.forEach((truth, i) => {
      const card = document.createElement("div");
      card.className = "flip-card";
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Truth number ${i + 1}`);
      card.innerHTML = `
        <div class="flip-inner">
          <div class="flip-face flip-front">
            <div class="num">${String(i + 1).padStart(2, "0")}</div>
            <span>Tap to reveal ♥</span>
          </div>
          <div class="flip-face flip-back">${truth}</div>
        </div>
      `;
      const toggle = () => {
        card.classList.toggle("is-flipped");
        audio.playTone(523.25 + i * 35, 0.45, 0.03);
      };
      card.addEventListener("click", toggle);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
      flipGrid.appendChild(card);
    });

    let allFlipped = false;
    flipAllBtn.addEventListener("click", () => {
      allFlipped = !allFlipped;
      flipGrid.querySelectorAll(".flip-card").forEach((c, idx) => {
        setTimeout(() => {
          c.classList.toggle("is-flipped", allFlipped);
        }, idx * 45);
      });
      flipAllBtn.textContent = allFlipped ? "Hide Cards ↺" : "Flip All 12 Cards ✦";
    });
  }

  // --- Interactive Constellation of Tuttu ---
  function initConstellation() {
    const canvas = document.getElementById("constellation-canvas");
    const ctx = canvas.getContext("2d");
    const promptEl = document.getElementById("sky-prompt");
    const listEl = document.getElementById("promise-list");
    const lightAllBtn = document.getElementById("light-all-stars-btn");
    const resetBtn = document.getElementById("reset-stars-btn");

    // Heart-like constellation coordinates (normalized 0..1)
    const stars = [
      { nx: 0.50, ny: 0.34, lit: false, note: 523.25 },
      { nx: 0.33, ny: 0.22, lit: false, note: 587.33 },
      { nx: 0.19, ny: 0.38, lit: false, note: 659.25 },
      { nx: 0.33, ny: 0.62, lit: false, note: 783.99 },
      { nx: 0.50, ny: 0.80, lit: false, note: 880.0 },
      { nx: 0.67, ny: 0.62, lit: false, note: 987.77 },
      { nx: 0.81, ny: 0.38, lit: false, note: 1046.5 }
    ];
    // Connect order closes back through top-right lobe
    const litOrder = [];

    const bgStars = Array.from({ length: 65 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.4 + 0.4,
      phase: Math.random() * Math.PI * 2
    }));

    // Build promise items
    const promiseEls = PROMISES.map((p, i) => {
      const div = document.createElement("div");
      div.className = "promise-item";
      div.textContent = `✦ Star ${i + 1}: Click a star in the sky to reveal...`;
      listEl.appendChild(div);
      return div;
    });

    const updateUI = () => {
      const count = stars.filter((s) => s.lit).length;
      if (count === stars.length) {
        promptEl.textContent = "✦ Constellation Complete — Forever Tuttu's Sky ♥";
      } else {
        promptEl.textContent = `Tap the glowing stars (${count} / ${stars.length} lit)`;
      }
      stars.forEach((s, i) => {
        if (s.lit) {
          promiseEls[i].classList.add("is-unlocked");
          promiseEls[i].textContent = `✦ ${PROMISES[i]}`;
        } else {
          promiseEls[i].classList.remove("is-unlocked");
          promiseEls[i].textContent = `✦ Star ${i + 1}: Click a star in the sky to reveal...`;
        }
      });
    };

    const lightStar = (idx) => {
      const s = stars[idx];
      if (s.lit) return;
      s.lit = true;
      litOrder.push(idx);
      audio.playTone(s.note, 0.9, 0.05);
      updateUI();

      const rect = canvas.getBoundingClientRect();
      window.spawnSparks(rect.left + s.nx * rect.width, rect.top + s.ny * rect.height, 20);

      if (stars.every((st) => st.lit)) {
        setTimeout(() => {
          window.spawnSparks(rect.left + rect.width * 0.5, rect.top + rect.height * 0.45, 70);
          audio.playTone(1046.5, 1.3, 0.05);
        }, 250);
      }
    };

    canvas.addEventListener("click", (e) => {
      const rect = canvas.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;

      let closest = -1;
      let minDist = 0.09;
      stars.forEach((s, i) => {
        const d = Math.hypot(s.nx - px, s.ny - py);
        if (d < minDist) {
          minDist = d;
          closest = i;
        }
      });
      if (closest !== -1) lightStar(closest);
    });

    lightAllBtn.addEventListener("click", () => {
      stars.forEach((_, idx) => {
        setTimeout(() => lightStar(idx), idx * 140);
      });
    });

    resetBtn.addEventListener("click", () => {
      stars.forEach((s) => (s.lit = false));
      litOrder.length = 0;
      updateUI();
    });

    let t = 0;
    function draw() {
      t += 0.03;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Subtle twilight nebula glow
      const neb = ctx.createRadialGradient(w * 0.5, h * 0.44, 15, w * 0.5, h * 0.44, w * 0.48);
      neb.addColorStop(0, "rgba(231, 184, 96, 0.12)");
      neb.addColorStop(0.55, "rgba(158, 197, 235, 0.06)");
      neb.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = neb;
      ctx.fillRect(0, 0, w, h);

      // Twinkling background stars
      for (const b of bgStars) {
        const alpha = 0.25 + 0.35 * Math.sin(t + b.phase);
        ctx.fillStyle = `rgba(255, 248, 235, ${alpha})`;
        ctx.beginPath();
        ctx.arc(b.x * w, b.y * h, b.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw faint guide lines
      ctx.strokeStyle = "rgba(246, 213, 142, 0.13)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([5, 6]);
      ctx.beginPath();
      stars.forEach((s, i) => {
        if (i === 0) ctx.moveTo(s.nx * w, s.ny * h);
        else ctx.lineTo(s.nx * w, s.ny * h);
      });
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw glowing connected segments between lit stars in sequence
      if (litOrder.length > 1) {
        ctx.strokeStyle = "rgba(246, 213, 142, 0.85)";
        ctx.lineWidth = 2.6;
        ctx.shadowColor = "rgba(246, 213, 142, 0.7)";
        ctx.shadowBlur = 12;
        ctx.beginPath();
        litOrder.forEach((idx, i) => {
          const s = stars[idx];
          if (i === 0) ctx.moveTo(s.nx * w, s.ny * h);
          else ctx.lineTo(s.nx * w, s.ny * h);
        });
        if (stars.every((s) => s.lit)) {
          ctx.lineTo(stars[litOrder[0]].nx * w, stars[litOrder[0]].ny * h);
        }
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      // Draw interactive stars
      stars.forEach((s, idx) => {
        const sx = s.nx * w;
        const sy = s.ny * h;
        const pulse = Math.sin(t * 2 + idx) * 2.5;
        const glowR = s.lit ? 24 + pulse : 15 + pulse * 0.6;
        const grad = ctx.createRadialGradient(sx, sy, 0, sx, sy, glowR);
        grad.addColorStop(0, s.lit ? "rgba(255, 244, 216, 0.95)" : "rgba(246, 213, 142, 0.6)");
        grad.addColorStop(1, "rgba(246, 213, 142, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sx, sy, glowR, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = s.lit ? "#fff6dc" : "#f2c97d";
        ctx.beginPath();
        ctx.arc(sx, sy, s.lit ? 6.5 : 4.6, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(draw);
    }

    updateUI();
    requestAnimationFrame(draw);
  }

  // --- Redeemable Vouchers ---
  function initVouchers() {
    const grid = document.getElementById("vouchers-grid");
    const resetBtn = document.getElementById("reset-vouchers-btn");
    const STORAGE_KEY = "tuttu_claimed_vouchers_v2";

    let claimed = new Set();
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(saved)) claimed = new Set(saved);
    } catch (_) {}

    const save = () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...claimed]));
      } catch (_) {}
    };

    const render = () => {
      grid.innerHTML = "";
      VOUCHERS.forEach((v) => {
        const isClaimed = claimed.has(v.id);
        const card = document.createElement("article");
        card.className = `voucher-card${isClaimed ? " is-claimed" : ""}`;
        card.tabIndex = 0;
        card.innerHTML = `
          <div class="voucher-top">
            <span>${v.code}</span>
            <span>Valid Anytime ♥</span>
          </div>
          <h3>${v.title}</h3>
          <p>${v.desc}</p>
          <div class="voucher-status">
            <span>${isClaimed ? "Saved for Tuttu ✨" : "Tap to Claim Voucher"}</span>
            <span>${isClaimed ? "Tap to undo" : "Claim →"}</span>
          </div>
          <div class="voucher-stamp">CLAIMED BY TUTTU</div>
        `;
        const toggle = (e) => {
          if (claimed.has(v.id)) {
            claimed.delete(v.id);
          } else {
            claimed.add(v.id);
            const rect = card.getBoundingClientRect();
            window.spawnSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, 28);
            audio.playTone(880, 0.7, 0.045);
          }
          save();
          render();
        };
        card.addEventListener("click", toggle);
        card.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggle(e);
          }
        });
        grid.appendChild(card);
      });
    };

    resetBtn.addEventListener("click", () => {
      claimed.clear();
      save();
      render();
    });

    render();
  }

  // --- Keepsake Greeting Card Studio ---
  function initStudio() {
    const portraitSel = document.getElementById("studio-portrait");
    const themeSel = document.getElementById("studio-theme");
    const presetSel = document.getElementById("studio-preset");
    const msgInput = document.getElementById("studio-message");
    const downloadBtn = document.getElementById("download-card-btn");
    const printBtn = document.getElementById("print-page-btn");
    const statusEl = document.getElementById("studio-status");
    const canvas = document.getElementById("card-canvas");
    const ctx = canvas.getContext("2d");

    const allOptions = [ORIGINAL_PORTRAIT, ...PORTRAITS];
    allOptions.forEach((p) => {
      const opt = document.createElement("option");
      opt.value = p.src;
      opt.textContent = `${p.short} — ${p.title}`;
      portraitSel.appendChild(opt);
    });
    portraitSel.value = PORTRAITS[0].src;

    const themes = {
      midnight: {
        bg1: "#11182c",
        bg2: "#070a13",
        border: "#e7b860",
        title: "#f8dc99",
        text: "#f4ede2",
        muted: "#b8c0d4"
      },
      ivory: {
        bg1: "#fbf5ea",
        bg2: "#efe3ce",
        border: "#b98431",
        title: "#7a5216",
        text: "#2c2219",
        muted: "#6b5843"
      },
      rose: {
        bg1: "#251423",
        bg2: "#100914",
        border: "#e8a8b8",
        title: "#f7cad5",
        text: "#fbf1f4",
        muted: "#cbb2bc"
      }
    };

    const wrapLines = (text, maxWidth) => {
      const words = text.trim().split(/\s+/);
      const lines = [];
      let line = "";
      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && line) {
          lines.push(line);
          line = word;
        } else {
          line = test;
        }
      }
      if (line) lines.push(line);
      return lines.slice(0, 4);
    };

    let cachedImg = new Image();
    let loadedSrc = "";

    const drawCard = () => {
      const th = themes[themeSel.value] || themes.midnight;
      const w = canvas.width;
      const h = canvas.height;

      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, th.bg1);
      bg.addColorStop(1, th.bg2);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Outer gold border
      ctx.strokeStyle = th.border;
      ctx.lineWidth = 3;
      ctx.strokeRect(28, 28, w - 56, h - 56);
      ctx.lineWidth = 1;
      ctx.strokeRect(40, 40, w - 80, h - 80);

      // Header text
      ctx.textAlign = "center";
      ctx.fillStyle = th.border;
      ctx.font = '600 20px "Plus Jakarta Sans", sans-serif';
      ctx.fillText("FOR TUTTU  ·  WITH ALL MY HEART", w / 2, 88);

      // Portrait frame
      const frameX = 130;
      const frameY = 120;
      const frameW = 640;
      const frameH = 920;

      if (cachedImg.complete && cachedImg.naturalWidth > 0) {
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(frameX, frameY, frameW, frameH, 20);
        ctx.clip();
        const imgAspect = cachedImg.naturalWidth / cachedImg.naturalHeight;
        const boxAspect = frameW / frameH;
        let dw = frameW;
        let dh = frameH;
        let dx = frameX;
        let dy = frameY;
        if (imgAspect > boxAspect) {
          dw = frameH * imgAspect;
          dx = frameX - (dw - frameW) / 2;
        } else {
          dh = frameW / imgAspect;
          dy = frameY - (dh - frameH) / 2;
        }
        ctx.drawImage(cachedImg, dx, dy, dw, dh);
        ctx.restore();
      }

      ctx.strokeStyle = th.border;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.roundRect(frameX, frameY, frameW, frameH, 20);
      ctx.stroke();

      // Quote / Note
      ctx.fillStyle = th.text;
      ctx.font = 'italic 600 32px "Cormorant Garamond", Georgia, serif';
      const lines = wrapLines(msgInput.value || "For Tuttu ♥", 680);
      lines.forEach((ln, idx) => {
        ctx.fillText(ln, w / 2, 1104 + idx * 40);
      });

      ctx.fillStyle = th.title;
      ctx.font = '600 22px "Plus Jakarta Sans", sans-serif';
      ctx.fillText("♥  Always Yours  ♥", w / 2, 1226);
    };

    const loadPortrait = (src) => {
      if (src === loadedSrc && cachedImg.complete) {
        drawCard();
        return;
      }
      loadedSrc = src;
      cachedImg = new Image();
      cachedImg.onload = drawCard;
      cachedImg.src = src;
    };

    portraitSel.addEventListener("change", () => loadPortrait(portraitSel.value));
    themeSel.addEventListener("change", drawCard);
    presetSel.addEventListener("change", () => {
      msgInput.value = presetSel.value;
      drawCard();
    });
    msgInput.addEventListener("input", drawCard);

    downloadBtn.addEventListener("click", () => {
      try {
        const url = canvas.toDataURL("image/png");
        const a = document.createElement("a");
        a.href = url;
        a.download = "for-tuttu-keepsake-card.png";
        a.click();
        statusEl.textContent = "Downloaded! Ready to share with Tuttu ♥";
      } catch (err) {
        statusEl.textContent =
          "Browser blocked canvas PNG export on file:// — check the pre-rendered cards in /cards/ or run via local server!";
      }
    });

    printBtn.addEventListener("click", () => window.print());

    loadPortrait(portraitSel.value);
  }

  // Boot everything
  document.addEventListener("DOMContentLoaded", () => {
    initAtmosphere();
    initIntroAndNav();
    initMultiverse();
    initWordsSection();
    initConstellation();
    initVouchers();
    initStudio();
  });
})();
