(() => {
  'use strict';

  const prefersReducedMotion = Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  // ===== MATRIX RAIN =====
  const canvas = document.getElementById('matrixCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    const chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン01010011010010100110100101001101001010011010010100110';
    let width = 0;
    let height = 0;
    let drops = [];

    function initMatrix() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const fontSize = 14;
      const columns = Math.floor(width / fontSize);
      drops = Array(columns).fill(1);
    }

    function drawMatrix() {
      if (!ctx) return;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, width, height);
      ctx.fillStyle = '#00ff41';
      ctx.font = '14px monospace';
      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * 14, drops[i] * 14);
        if (drops[i] * 14 > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }

    initMatrix();
    window.addEventListener('resize', initMatrix);
    if (prefersReducedMotion) {
      drawMatrix();
    } else {
      setInterval(drawMatrix, 50);
    }
  }

  // ===== MOBILE MENU =====
  const hamburger = document.getElementById('hamburger');
  const navLinksList = document.getElementById('navLinks');
  function closeMobileMenu() {
    if (!hamburger || !navLinksList) return;
    navLinksList.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
  }
  if (hamburger && navLinksList) {
    hamburger.addEventListener('click', () => {
      const isOpen = navLinksList.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });
    navLinksList.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinksList.classList.contains('open')) {
        closeMobileMenu();
        hamburger.focus();
      }
    });
  }

  // ===== SCROLL PROGRESS & ACTIVE NAV =====
  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    scrollProgress.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
  }

  // ===== HERO STAT COUNT-UP =====
  const statValues = document.querySelectorAll('.hero-stat-value[data-count]');
  if (statValues.length && !prefersReducedMotion) {
    const start = performance.now();
    const duration = 700;
    function stepStats(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      statValues.forEach((el) => {
        const target = Number(el.getAttribute('data-count')) || 0;
        const suffix = el.getAttribute('data-suffix') || '';
        const val = Math.max(1, Math.round(target * eased));
        el.textContent = (progress >= 1 ? target : val) + suffix;
      });
      if (progress < 1) {
        window.requestAnimationFrame(stepStats);
      }
    }
    window.requestAnimationFrame(stepStats);
  }

  // ===== ACTIVE NAV ON SCROLL =====
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a');
  function updateActiveNav() {
    updateScrollProgress();
    if (!sections.length) return;
    let current = sections[0].id;
    const atBottom = (window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 24);
    if (atBottom) {
      current = sections[sections.length - 1].id;
    } else {
      sections.forEach((s) => {
        if (window.scrollY >= s.offsetTop - 120) current = s.id;
      });
    }
    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href') === '#' + current) {
        link.classList.add('active');
      }
    });
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  window.addEventListener('hashchange', updateActiveNav);
  updateActiveNav();

  // ===== SCROLL REVEAL (handles jump-scrolling too) =====
  const revealEls = document.querySelectorAll('.reveal');
  function revealVisibleOrPassed() {
    revealEls.forEach((el) => {
      if (el.classList.contains('visible')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 40) {
        el.classList.add('visible');
      }
    });
  }
  const observer = new IntersectionObserver((entries) => {
    let delayIdx = 0;
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        if (prefersReducedMotion) {
          entry.target.classList.add('visible');
        } else {
          const delay = Math.min(delayIdx++, 4) * 50;
          setTimeout(() => entry.target.classList.add('visible'), delay);
        }
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.05 });
  if (prefersReducedMotion) {
    revealEls.forEach((el) => el.classList.add('visible'));
  } else {
    revealEls.forEach((el) => observer.observe(el));
  }
  window.addEventListener('scroll', revealVisibleOrPassed, { passive: true });
  window.addEventListener('hashchange', () => setTimeout(revealVisibleOrPassed, 100));
  revealVisibleOrPassed();

  // ===== CLASSIFIED GARTNER CARD: KABOOM + BROKEN MATRIX =====
  const gartnerCard = document.getElementById('gartnerCard');
  const decryptBtn = document.getElementById('decryptGartnerBtn');
  const rebootBtn = document.getElementById('rebootGartnerBtn');
  const countdownEl = document.getElementById('gartnerCountdown');
  const probeStatusEl = document.getElementById('gartnerProbeStatus');
  const defaultView = document.getElementById('gartnerDefaultView');
  const detonatedView = document.getElementById('gartnerDetonatedView');
  const classifiedCanvas = document.getElementById('classifiedMatrixCanvas');

  if (gartnerCard && decryptBtn && rebootBtn && defaultView && detonatedView && classifiedCanvas) {
    const cCtx = classifiedCanvas.getContext('2d');
    const brokenGlyphs = ['0', '1', 'X', '#', '!', '?', 'ERR', '0xDEAD', '403', 'アイ', 'カキ', 'シス'];
    const blastColors = ['#ff0040', '#ff6600', '#00ff41', '#00f0ff'];
    let countdownTimer = null;
    let kaboomTimeout = null;
    let rafId = null;
    let drops = [];
    let particles = [];

    function setProbeStatus(text) {
      if (probeStatusEl) {
        probeStatusEl.textContent = text;
      }
    }

    function sizeCardCanvas() {
      classifiedCanvas.width = gartnerCard.clientWidth;
      classifiedCanvas.height = gartnerCard.clientHeight;
      const cols = Math.max(1, Math.floor(classifiedCanvas.width / 16));
      drops = Array.from({ length: cols }, () => Math.floor(Math.random() * 12));
    }

    function spawnBlastParticles() {
      const cx = classifiedCanvas.width / 2;
      const cy = classifiedCanvas.height / 2;
      particles = Array.from({ length: 48 }, () => {
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.5 + Math.random() * 6.5;
        return {
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          decay: 0.015 + Math.random() * 0.02,
          glyph: brokenGlyphs[Math.floor(Math.random() * brokenGlyphs.length)],
          color: blastColors[Math.floor(Math.random() * blastColors.length)]
        };
      });
    }

    function renderBrokenMatrix() {
      if (!cCtx) return;
      const cw = classifiedCanvas.width;
      const ch = classifiedCanvas.height;

      cCtx.fillStyle = 'rgba(10, 0, 4, 0.16)';
      cCtx.fillRect(0, 0, cw, ch);
      cCtx.font = '13px monospace';

      for (let i = 0; i < drops.length; i++) {
        if (Math.random() > 0.32) {
          const glyph = brokenGlyphs[Math.floor(Math.random() * brokenGlyphs.length)];
          cCtx.fillStyle = Math.random() > 0.35 ? '#ff0040' : '#00ff41';
          const jitterX = (Math.random() - 0.5) * 4;
          cCtx.fillText(glyph, i * 16 + jitterX, drops[i] * 16);
        }
        if (drops[i] * 16 > ch && Math.random() > 0.92) {
          drops[i] = 0;
        } else {
          drops[i] += Math.random() > 0.2 ? 1 : 0;
        }
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.life -= p.decay;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        cCtx.save();
        cCtx.globalAlpha = p.life;
        cCtx.fillStyle = p.color;
        cCtx.fillText(p.glyph, p.x, p.y);
        cCtx.restore();
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderBrokenMatrix);
      }
    }

    function stopCardFx() {
      if (countdownTimer) {
        clearInterval(countdownTimer);
        countdownTimer = null;
      }
      if (kaboomTimeout) {
        clearTimeout(kaboomTimeout);
        kaboomTimeout = null;
      }
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (cCtx) {
        cCtx.clearRect(0, 0, classifiedCanvas.width, classifiedCanvas.height);
      }
    }

    function detonateCard() {
      sizeCardCanvas();
      spawnBlastParticles();
      gartnerCard.classList.remove('is-arming');
      gartnerCard.classList.add('is-kaboom', 'is-detonated');
      defaultView.classList.add('is-hidden');
      detonatedView.classList.remove('is-hidden');
      setProbeStatus('✖ SELF-DESTRUCT TRIGGERED');
      if (countdownEl) countdownEl.textContent = '';

      kaboomTimeout = setTimeout(() => {
        gartnerCard.classList.remove('is-kaboom');
      }, 750);

      if (prefersReducedMotion) {
        renderBrokenMatrix();
      } else {
        rafId = window.requestAnimationFrame(renderBrokenMatrix);
      }
    }

    gartnerCard.addEventListener('mouseenter', () => {
      if (!gartnerCard.classList.contains('is-detonated') && !decryptBtn.disabled) {
        setProbeStatus('⚠ OSINT PROBE DETECTED');
      }
    });

    gartnerCard.addEventListener('mouseleave', () => {
      if (!gartnerCard.classList.contains('is-detonated') && !decryptBtn.disabled) {
        setProbeStatus('ZERO-TRUST ENFORCED');
      }
    });

    decryptBtn.addEventListener('click', () => {
      if (decryptBtn.disabled) return;
      decryptBtn.disabled = true;
      gartnerCard.classList.add('is-arming');
      let remaining = 3;
      setProbeStatus('⚠ INTRUSION COUNTDOWN');
      if (countdownEl) countdownEl.textContent = 'SELF-DESTRUCT IN ' + remaining + '...';

      countdownTimer = setInterval(() => {
        remaining -= 1;
        if (remaining > 0) {
          if (countdownEl) countdownEl.textContent = 'SELF-DESTRUCT IN ' + remaining + '...';
        } else {
          clearInterval(countdownTimer);
          countdownTimer = null;
          detonateCard();
        }
      }, 420);
    });

    rebootBtn.addEventListener('click', () => {
      stopCardFx();
      gartnerCard.classList.remove('is-arming', 'is-kaboom', 'is-detonated');
      detonatedView.classList.add('is-hidden');
      defaultView.classList.remove('is-hidden');
      decryptBtn.disabled = false;
      if (countdownEl) countdownEl.textContent = '';
      setProbeStatus('ZERO-TRUST ENFORCED');
    });

    window.addEventListener('resize', () => {
      if (gartnerCard.classList.contains('is-detonated')) {
        sizeCardCanvas();
      }
    });
  }

  // ===== REDACTED PRINTABLE CV =====
  const printCvBtn = document.getElementById('printCvBtn');
  if (printCvBtn) {
    printCvBtn.addEventListener('click', () => {
      revealVisibleOrPassed();
      window.print();
    });
  }

  // ===== INTERACTIVE HERO TERMINAL =====
  const terminalForm = document.getElementById('terminalForm');
  const terminalInput = document.getElementById('terminalInput');
  const terminalOutput = document.getElementById('terminalOutput');
  const heroTerminal = document.querySelector('.hero-terminal');

  if (terminalForm && terminalInput && terminalOutput) {
    const history = [];
    let historyIdx = -1;

    const commandMap = {
      help: {
        tone: 'cyan',
        lines: [
          'Available commands: whoami, skills, cyberfeed, scopeguard, certs, contact, security.txt, clear',
          'Tip: try `sudo` or `cat /var/log/gartner_ops.enc` if you dare.'
        ]
      },
      whoami: {
        tone: 'green',
        lines: [
          'Himanshu Awasthi — Senior Security Engineer & AppSec Specialist (7+ yrs)',
          'STRIDE Threat Modeling | Secure SDLC | PSIRT/CVSS | Manual Pentesting | Top 1% THM'
        ]
      },
      skills: {
        tone: 'green',
        lines: [
          'Product & AppSec: STRIDE/DREAD, Secure SDLC, PSIRT, SBOM/SCA, OWASP/CWE, CMMC/NIST',
          'Tooling: Burp Suite Pro, ZAP, Black Duck, Checkmarx, Fortify, Sysdig, Splunk, Radare2',
          'Code & Cloud: C/C++, Python, Java, Rust, JS | AWS, Azure, Linux, PostgreSQL'
        ]
      },
      cyberfeed: {
        tone: 'cyan',
        lines: [
          'CyberFeed // Daily Threat Intelligence Brain Map (30-day rolling archive)',
          'URL: https://ihackpy.github.io/CyberFeed/'
        ]
      },
      scopeguard: {
        tone: 'cyan',
        lines: [
          'ScopeGuard // Zero-Trust AI Agent & MCP Permission Auditor (100% client-side)',
          'Live: https://ihackpy.github.io/ScopeGuard/',
          'Repo: https://github.com/IHackPy/ScopeGuard'
        ]
      },
      certs: {
        tone: 'green',
        lines: [
          '9 Verified Credentials: GIAC/SANS SEC560, CPENT (Master), CEH Master & CEHv11,',
          'CASE Java & .NET, Certified API Security Analyst, ISC2 CC, SC-900/AZ-900, AWS CCP, Claude Associate'
        ]
      },
      contact: {
        tone: 'cyan',
        lines: [
          'Email: ihackpy@protonmail.com',
          'LinkedIn: https://www.linkedin.com/in/ihackpy/',
          'GitHub: https://github.com/IHackPy',
          'TryHackMe: https://tryhackme.com/p/ihackpy'
        ]
      },
      'security.txt': {
        tone: 'cyan',
        lines: [
          'RFC 9116 Policy: https://ihackpy.github.io/.well-known/security.txt',
          'Contact: mailto:ihackpy@protonmail.com'
        ]
      },
      sudo: {
        tone: 'err',
        lines: ['Permission denied: ihackpy is not in your sudoers file. Nice try.']
      },
      'cat /var/log/gartner_ops.enc': {
        tone: 'err',
        lines: ['[REDACTED // NDA_LOCKED] Nice try. Scroll to #experience and click Decrypt Details instead.']
      }
    };

    function appendTerminalLine(text, className) {
      const div = document.createElement('div');
      div.className = className;
      div.textContent = text;
      terminalOutput.appendChild(div);
    }

    terminalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const raw = terminalInput.value.trim();
      if (!raw) return;

      history.push(raw);
      historyIdx = history.length;

      const cmdLine = document.createElement('div');
      cmdLine.className = 'line';
      const promptSpan = document.createElement('span');
      promptSpan.className = 'prompt';
      promptSpan.textContent = '└─$ ';
      const cmdSpan = document.createElement('span');
      cmdSpan.className = 'cmd';
      cmdSpan.textContent = raw;
      cmdLine.appendChild(promptSpan);
      cmdLine.appendChild(cmdSpan);
      terminalOutput.appendChild(cmdLine);

      const normalized = raw.toLowerCase();
      if (normalized === 'clear') {
        terminalOutput.textContent = '';
      } else if (Object.prototype.hasOwnProperty.call(commandMap, normalized)) {
        const res = commandMap[normalized];
        res.lines.forEach((line) => appendTerminalLine(line, 'terminal-res-line ' + res.tone));
      } else if (normalized.startsWith('sudo ')) {
        appendTerminalLine('Permission denied: nice try. Stick to `help`.', 'terminal-res-line err');
      } else {
        appendTerminalLine('bash: ' + raw + ': command not found (type "help")', 'terminal-res-line err');
      }

      terminalInput.value = '';
      terminalOutput.scrollTop = terminalOutput.scrollHeight;
    });

    terminalInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') {
        if (history.length > 0 && historyIdx > 0) {
          e.preventDefault();
          historyIdx -= 1;
          terminalInput.value = history[historyIdx];
        }
      } else if (e.key === 'ArrowDown') {
        if (historyIdx < history.length - 1) {
          e.preventDefault();
          historyIdx += 1;
          terminalInput.value = history[historyIdx];
        } else {
          historyIdx = history.length;
          terminalInput.value = '';
        }
      }
    });

    if (heroTerminal) {
      heroTerminal.addEventListener('click', () => {
        const selection = window.getSelection();
        if (!selection || selection.toString().length === 0) {
          terminalInput.focus();
        }
      });
    }
  }
})();
