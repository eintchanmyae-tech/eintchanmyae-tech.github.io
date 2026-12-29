// ---------- Nav: shrink border on scroll + mobile menu ----------
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    });
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    menuToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

    // ---------- Reveal on scroll ----------
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

    // ---------- Ripple effect on clickable buttons ----------
    document.querySelectorAll('[data-ripple]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const r = btn.getBoundingClientRect();
        const size = Math.max(r.width, r.height);
        const span = document.createElement('span');
        span.className = 'ripple';
        span.style.width = span.style.height = size + 'px';
        span.style.left = (e.clientX - r.left - size / 2) + 'px';
        span.style.top = (e.clientY - r.top - size / 2) + 'px';
        btn.appendChild(span);
        setTimeout(() => span.remove(), 600);
      });
    });

    // ---------- 3D tilt on hero image ----------
    const frame = document.getElementById('tiltFrame');
    const hero = document.querySelector('.hero-visual');
    if (window.matchMedia('(pointer: fine)').matches) {
      hero.addEventListener('mousemove', (e) => {
        const r = hero.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        frame.style.transform = `perspective(1000px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      });
      hero.addEventListener('mouseleave', () => frame.style.transform = '');
    }

    // ---------- Cursor glow ----------
    const glow = document.getElementById('cursorGlow');
    if (window.matchMedia('(pointer: fine)').matches) {
      window.addEventListener('mousemove', (e) => {
        glow.style.left = e.clientX + 'px';
        glow.style.top = e.clientY + 'px';
        glow.style.opacity = 1;
      });
    } else {
      glow.style.display = 'none';
    }

    // ---------- Project modal with video ----------
    const projects = {
      robot: {
        school: 'Republic Polytechnic',
        title: 'Arduino-Powered Robot Car',
        src: 'assets/robot-car-demo.mp4',
        portrait: false,
        scope: [
          'Assembled and developed a four-wheel robot car using an Arduino microcontroller.',
          'Programmed the robot to follow a designated path using line-following functionality.',
          'Implemented circular-path navigation through Arduino programming.',
          'Tested the robot’s movement and adjusted the program to improve its navigation.'
        ]
      },
      seven: {
        school: 'Republic Polytechnic',
        title: 'PIC18F4520 Seven-Segment Student ID Display',
        src: 'assets/seven-segment-demo.mp4',
        portrait: false,
        scope: [
          'Programmed the PIC18F4520 microcontroller to control the seven-segment display.',
          'Configured GPIO pins to send signals to the display.',
          'Implemented the display sequence to show the eight-digit student ID.',
          'Tested and troubleshot the circuit to ensure the digits displayed correctly.'
        ]
      },
      monitor: {
        school: 'Republic Polytechnic',
        title: 'Arduino-Based Temperature & Humidity Monitoring System',
        src: 'assets/monitoring-demo.mp4',
        portrait: true,
        scope: [
          'Programmed the Arduino UNO R4 WiFi to read temperature and humidity data from the DHT22 sensor.',
          'Integrated an OLED display to show real-time environmental readings.',
          'Connected an H-bridge motor driver to control two cooling fans.',
          'Assembled and tested the system to verify sensor readings, display output and fan operation.'
        ]
      }
    };

    const modal = document.getElementById('modal');
    const modalVideo = document.getElementById('modalVideo');
    const modalScope = document.getElementById('modalScope');

    function openProject(key) {
      const p = projects[key];
      document.getElementById('modalSchool').textContent = p.school;
      document.getElementById('modalTitle').textContent = p.title;
      modalVideo.src = p.src;
      modalVideo.classList.toggle('portrait', p.portrait);
      modalScope.innerHTML = p.scope.map(s => `<li>${s}</li>`).join('');
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
    }
    function closeProject() {
      modal.classList.remove('open');
      modalVideo.pause();
      modalVideo.removeAttribute('src');
      modalVideo.load();
      document.body.style.overflow = '';
    }
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', () => openProject(card.dataset.project));
    });
    document.getElementById('closeModal').addEventListener('click', closeProject);
    modal.addEventListener('click', (e) => { if (e.target === modal) closeProject(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) closeProject(); });
