class NewYearCelebration {
  constructor() {
    this.fireworksCanvas = document.getElementById("fireworksCanvas");
    this.particlesCanvas = document.getElementById("particlesCanvas");
    this.snowCanvas = document.getElementById("snowCanvas");
    this.celebrationCanvas = document.getElementById("celebrationCanvas");
    this.fireworksCtx = this.fireworksCanvas.getContext("2d");
    this.particlesCtx = this.particlesCanvas.getContext("2d");
    this.snowCtx = this.snowCanvas.getContext("2d");
    this.celebrationCtx = this.celebrationCanvas.getContext("2d");

    this.fireworks = [];
    this.particles = [];
    this.confetti = [];
    this.snowflakes = [];
    this.celebrationParticles = [];

    this.snowEnabled = true;
    this.musicPlaying = false;

    // Dynamic countdown configuration
    this.currentYear = 2027;
    this.cycleDuration = 7 * 24 * 60 * 60 * 1000; // 7 days in milliseconds
    this.cycleStartTime = Date.now();
    this.newYearReached = false;

    this.init();
  }

  init() {
    this.resizeCanvas();
    window.addEventListener("resize", () => this.resizeCanvas());

    this.initFireworks();
    this.initParticles();
    this.initSnow();
    this.initCountdown();
    this.initEventListeners();
    this.initQuoteCarousel();
    this.startYearTransition();
    this.checkJanuaryLaunch();
    this.checkNewYearMidnight();
    this.attemptAutoplay();
    this.updateYearDisplay(); // Initialize year display

    this.animate();
  }

  resizeCanvas() {
    this.fireworksCanvas.width = window.innerWidth;
    this.fireworksCanvas.height = window.innerHeight;
    this.particlesCanvas.width = window.innerWidth;
    this.particlesCanvas.height = window.innerHeight;
    this.snowCanvas.width = window.innerWidth;
    this.snowCanvas.height = window.innerHeight;
    this.celebrationCanvas.width = window.innerWidth;
    this.celebrationCanvas.height = window.innerHeight;
  }

  initFireworks() {
    const colors = [
      "#FFD700",
      "#FF69B4",
      "#00CED1",
      "#9B59B6",
      "#FF1493",
      "#00FFFF",
    ];

    setInterval(() => {
      if (Math.random() > 0.8 && !this.newYearReached) {
        this.createFirework(
          Math.random() * this.fireworksCanvas.width,
          this.fireworksCanvas.height,
          colors[Math.floor(Math.random() * colors.length)]
        );
      }
    }, 1500);

    this.fireworksCanvas.addEventListener("click", (e) => {
      const colors = ["#FFD700", "#FF69B4", "#00CED1", "#9B59B6"];
      for (let i = 0; i < 2; i++) {
        setTimeout(() => {
          this.createFirework(
            e.clientX,
            e.clientY,
            colors[Math.floor(Math.random() * colors.length)]
          );
        }, i * 100);
      }
    });
  }

  createFirework(x, y, color) {
    const particleCount = 60;
    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount;
      const velocity = 2 + Math.random() * 3;
      this.fireworks.push({
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity,
        alpha: 1,
        color,
        decay: 0.02 + Math.random() * 0.015,
        gravity: 0.08,
      });
    }
  }

  // Enhanced firework types for New Year celebration
  createBurstFirework(x, y, color, layers = 2) {
    for (let layer = 0; layer < layers; layer++) {
      const particleCount = 40 + layer * 20;
      const velocity = 1.5 + layer * 0.8;
      const delay = layer * 50;

      setTimeout(() => {
        for (let i = 0; i < particleCount; i++) {
          const angle = (Math.PI * 2 * i) / particleCount;
          const velocityVariation = velocity + Math.random() * 1.5;
          this.fireworks.push({
            x,
            y,
            vx: Math.cos(angle) * velocityVariation,
            vy: Math.sin(angle) * velocityVariation,
            alpha: 1,
            color,
            decay: 0.015 + Math.random() * 0.01,
            gravity: 0.05 + layer * 0.02,
            size: 2 + layer * 0.5,
          });
        }
      }, delay);
    }
  }

  createHeartFirework(x, y, color) {
    const points = 30;
    for (let i = 0; i < points; i++) {
      const t = (i / points) * Math.PI * 2;
      const heartX = 16 * Math.pow(Math.sin(t), 3);
      const heartY = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );

      const scale = 0.3;
      this.fireworks.push({
        x,
        y,
        vx: heartX * scale,
        vy: heartY * scale,
        alpha: 1,
        color,
        decay: 0.015,
        gravity: 0.08,
        size: 3,
      });
    }
  }

  createStarFirework(x, y, color) {
    const points = 5;
    const outerRadius = 5;
    const innerRadius = 2.5;

    for (let i = 0; i < points * 2; i++) {
      const angle = (Math.PI * i) / points;
      const radius = i % 2 === 0 ? outerRadius : innerRadius;

      this.fireworks.push({
        x,
        y,
        vx: Math.cos(angle) * radius,
        vy: Math.sin(angle) * radius,
        alpha: 1,
        color,
        decay: 0.015,
        gravity: 0.08,
        size: 3,
      });
    }
  }

  createWillowFirework(x, y, color) {
    const particleCount = 50;
    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount;
      const velocity = 1 + Math.random() * 2;
      const particle = {
        x,
        y,
        vx: Math.cos(angle) * velocity,
        vy: Math.sin(angle) * velocity - 2,
        alpha: 1,
        color,
        decay: 0.008,
        gravity: 0.15,
        size: 2,
        trail: [],
      };

      // Create trailing effect
      for (let j = 0; j < 5; j++) {
        particle.trail.push({
          x: particle.x,
          y: particle.y,
          alpha: 1 - j * 0.2,
        });
      }

      this.fireworks.push(particle);
    }
  }

  createRingFirework(x, y, color) {
    const ringCount = 3;
    for (let ring = 0; ring < ringCount; ring++) {
      const particleCount = 30;
      const radius = 2 + ring * 1.5;
      const delay = ring * 100;

      setTimeout(() => {
        for (let i = 0; i < particleCount; i++) {
          const angle = (Math.PI * 2 * i) / particleCount;
          this.fireworks.push({
            x,
            y,
            vx: Math.cos(angle) * radius,
            vy: Math.sin(angle) * radius,
            alpha: 1,
            color,
            decay: 0.02,
            gravity: 0.05,
            size: 2,
          });
        }
      }, delay);
    }
  }

  initParticles() {
    const particleCount = 30;
    for (let i = 0; i < particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.particlesCanvas.width,
        y: Math.random() * this.particlesCanvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: 1 + Math.random() * 1.5,
        alpha: 0.3 + Math.random() * 0.4,
        twinkleSpeed: 0.01 + Math.random() * 0.02,
      });
    }
  }

  initConfetti() {
    const colors = ["#FFD700", "#FF69B4", "#00CED1", "#9B59B6", "#FFFFFF"];
    const confettiCount = 80;

    for (let i = 0; i < confettiCount; i++) {
      this.confetti.push({
        x: Math.random() * this.particlesCanvas.width,
        y: -20 - Math.random() * 300,
        vx: (Math.random() - 0.5) * 3,
        vy: 2 + Math.random() * 3,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 4 + Math.random() * 6,
        alpha: 1,
      });
    }
  }

  initSnow() {
    const snowflakeCount = 80;

    // Create initial snowflakes from upper sides
    for (let i = 0; i < snowflakeCount; i++) {
      // Alternate between left and right sides
      const isLeftSide = i % 2 === 0;
      this.snowflakes.push(this.createSnowflake(isLeftSide));
    }

    // Start continuous snow generation from upper sides
    this.startSideSnowGeneration();
  }

  // Start continuous snow generation from upper left and right
  startSideSnowGeneration() {
    // Generate new snowflakes periodically
    setInterval(() => {
      if (this.snowEnabled && this.snowflakes.length < 120) {
        // Generate from left side
        this.snowflakes.push(this.createSnowflake(true));
        // Generate from right side
        this.snowflakes.push(this.createSnowflake(false));
      }
    }, 300);
  }

  createSnowflakes(count) {
    for (let i = 0; i < count; i++) {
      const isLeftSide = Math.random() > 0.5;
      this.snowflakes.push(this.createSnowflake(isLeftSide));
    }
  }

  createSnowflake(fromLeftSide = Math.random() > 0.5) {
    const size = 1.5 + Math.random() * 3;

    // Generate snowflake from upper left or right side
    let x, initialY;
    if (fromLeftSide) {
      // Upper left side - start just outside left edge, random height in top 20%
      x = -20;
      initialY = Math.random() * (this.snowCanvas.height * 0.2);
    } else {
      // Upper right side - start just outside right edge, random height in top 20%
      x = this.snowCanvas.width + 20;
      initialY = Math.random() * (this.snowCanvas.height * 0.2);
    }

    const y = initialY;
    const speed = 0.3 + Math.random() * 0.8;
    const opacity = 0.5 + Math.random() * 0.5; // More visible snowflakes

    // Directional drift based on origin side
    const drift = fromLeftSide
      ? 0.05 + Math.random() * 0.15
      : -(0.05 + Math.random() * 0.15);
    const swaySpeed = 0.005 + Math.random() * 0.015;
    const swayOffset = Math.random() * Math.PI * 2;

    const colors = [
      "#E8D5B7",
      "#C9B8A8",
      "#B8A696",
      "#D4C5B0",
      "#FFD700",
      "#DEB887",
      "#F5DEB3",
      "#FFE4B5",
      "#FAEBD7",
      "#FFF8DC",
    ];
    const color = colors[Math.floor(Math.random() * colors.length)];

    return {
      x,
      y,
      size,
      speed,
      opacity,
      drift,
      swaySpeed,
      swayOffset,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 0.3,
      color,
      fromLeftSide,
      // Add a spawn time for staggered animation
      spawnTime: Date.now(),
    };
  }

  checkJanuaryLaunch() {
    const now = new Date();

    // If it's January (month 0), trigger celebration with the current year
    if (now.getMonth() === 0) {
      // Update currentYear to actual current year if in January
      this.currentYear = now.getFullYear();
      this.updateYearDisplay();

      setTimeout(() => {
        this.triggerCelebration();
      }, 1000);
    }
  }

  // Check for New Year's Eve midnight and trigger spectacular fireworks
  checkNewYearMidnight() {
    const now = new Date();
    const currentYear = now.getFullYear();
    const newYearDate = new Date(`January 1, ${currentYear + 1} 00:00:00`);

    // Calculate time until midnight
    const timeUntilMidnight = newYearDate.getTime() - now.getTime();

    // If it's already past midnight on January 1st, trigger immediately
    if (
      now.getMonth() === 0 &&
      now.getDate() === 1 &&
      now.getHours() === 0 &&
      now.getMinutes() < 5
    ) {
      // Update to actual current year and trigger midnight fireworks
      this.currentYear = currentYear;
      this.updateYearDisplay();
      this.triggerMidnightFireworks();
    }
    // Otherwise, set a timer for midnight
    else if (timeUntilMidnight > 0 && timeUntilMidnight < 24 * 60 * 60 * 1000) {
      // Within 24 hours
      setTimeout(() => {
        // Update year to the upcoming year when midnight strikes
        this.currentYear = currentYear + 1;
        this.updateYearDisplay();
        this.triggerMidnightFireworks();
      }, timeUntilMidnight);
    }
  }

  // Spectacular midnight fireworks show
  triggerMidnightFireworks() {
    const colors = [
      "#FFD700",
      "#FF69B4",
      "#00CED1",
      "#9B59B6",
      "#FF1493",
      "#00FFFF",
      "#FF4500",
      "#32CD32",
      "#FF1744",
      "#D500F9",
    ];
    const upperSectionHeight = window.innerHeight * 0.4; // Upper 40% of the screen

    // Create a countdown effect before the main show
    this.createCountdownEffect(() => {
      // Main fireworks show - multiple waves
      this.launchFireworkWave(1, colors, upperSectionHeight);
      setTimeout(
        () => this.launchFireworkWave(2, colors, upperSectionHeight),
        2000
      );
      setTimeout(
        () => this.launchFireworkWave(3, colors, upperSectionHeight),
        4000
      );
      setTimeout(
        () => this.launchFireworkWave(4, colors, upperSectionHeight),
        6000
      );
      setTimeout(
        () => this.launchGrandFinale(colors, upperSectionHeight),
        8000
      );

      // Continue with periodic fireworks for 2 minutes
      this.continueCelebration(colors, upperSectionHeight, 120000);
    });
  }

  // Create a countdown effect before the fireworks
  createCountdownEffect(callback) {
    let count = 5;
    const countdownInterval = setInterval(() => {
      // Display countdown number
      this.displayCountdownNumber(count);
      count--;

      if (count < 0) {
        clearInterval(countdownInterval);
        callback();
      }
    }, 1000);
  }

  // Display countdown number in the center of the screen
  displayCountdownNumber(number) {
    if (number < 0) return;

    const canvas = this.celebrationCanvas;
    const ctx = this.celebrationCtx;

    // Create temporary number display
    const numberDisplay = {
      number,
      alpha: 1,
      scale: 0.5,
      targetScale: 1.5,
    };

    const animateNumber = () => {
      if (numberDisplay.alpha <= 0) return;

      // Animate scale and alpha
      numberDisplay.scale +=
        (numberDisplay.targetScale - numberDisplay.scale) * 0.1;
      numberDisplay.alpha -= 0.02;

      // Clear and draw
      ctx.save();
      ctx.globalAlpha = numberDisplay.alpha;
      ctx.fillStyle = "#FFD700";
      ctx.font = `bold ${150 * numberDisplay.scale}px Orbitron`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.shadowBlur = 20;
      ctx.shadowColor = "#FFD700";
      ctx.fillText(
        numberDisplay.number.toString(),
        canvas.width / 2,
        canvas.height / 2
      );
      ctx.restore();

      if (numberDisplay.alpha > 0) {
        requestAnimationFrame(animateNumber);
      }
    };

    animateNumber();
  }

  // Launch a wave of fireworks
  launchFireworkWave(waveNumber, colors, maxHeight) {
    const fireworkCount = 5 + waveNumber * 2;

    for (let i = 0; i < fireworkCount; i++) {
      setTimeout(() => {
        const x = Math.random() * this.fireworksCanvas.width;
        const y = Math.random() * maxHeight;
        const color = colors[Math.floor(Math.random() * colors.length)];

        // Use different firework types based on wave
        switch (waveNumber) {
          case 1:
            this.createBurstFirework(x, y, color, 2);
            break;
          case 2:
            this.createRingFirework(x, y, color);
            break;
          case 3:
            this.createStarFirework(x, y, color);
            break;
          case 4:
            this.createWillowFirework(x, y, color);
            break;
        }
      }, i * 300);
    }
  }

  // Launch the grand finale
  launchGrandFinale(colors, maxHeight) {
    const finaleCount = 15;

    for (let i = 0; i < finaleCount; i++) {
      setTimeout(() => {
        const x = Math.random() * this.fireworksCanvas.width;
        const y = Math.random() * maxHeight;
        const color = colors[Math.floor(Math.random() * colors.length)];

        // Mix of all firework types for the finale
        const fireworkType = Math.floor(Math.random() * 5);
        switch (fireworkType) {
          case 0:
            this.createBurstFirework(x, y, color, 3);
            break;
          case 1:
            this.createHeartFirework(x, y, color);
            break;
          case 2:
            this.createStarFirework(x, y, color);
            break;
          case 3:
            this.createWillowFirework(x, y, color);
            break;
          case 4:
            this.createRingFirework(x, y, color);
            break;
        }
      }, i * 200);
    }
  }

  // Continue celebration with periodic fireworks
  continueCelebration(colors, maxHeight, duration) {
    const endTime = Date.now() + duration;

    const celebrationInterval = setInterval(() => {
      if (Date.now() > endTime) {
        clearInterval(celebrationInterval);
        return;
      }

      // Launch random firework
      const x = Math.random() * this.fireworksCanvas.width;
      const y = Math.random() * maxHeight;
      const color = colors[Math.floor(Math.random() * colors.length)];
      const fireworkType = Math.floor(Math.random() * 5);

      switch (fireworkType) {
        case 0:
          this.createBurstFirework(x, y, color);
          break;
        case 1:
          this.createHeartFirework(x, y, color);
          break;
        case 2:
          this.createStarFirework(x, y, color);
          break;
        case 3:
          this.createWillowFirework(x, y, color);
          break;
        case 4:
          this.createRingFirework(x, y, color);
          break;
      }
    }, 1500);
  }

  attemptAutoplay() {
    const music = document.getElementById("celebrationMusic");
    music.volume = 0.5; // Set volume to 50%

    // Create a user interaction prompt immediately
    this.createMusicPrompt();

    // Try multiple approaches for autoplay
    const tryPlay = () => {
      // First try with muted autoplay (more likely to be allowed)
      music.muted = true;
      const playPromise = music.play();

      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            console.log("Muted autoplay started successfully");
            this.musicPlaying = true;
            document.getElementById("musicToggle").classList.add("active");

            // Try to unmute after a short delay
            setTimeout(() => {
              music.muted = false;
              console.log("Music unmuted successfully");
            }, 500);
          })
          .catch(() => {
            console.log("Autoplay blocked, waiting for user interaction");
            this.musicPlaying = false;

            // Fallback: try to play on any user interaction
            const enableAudio = () => {
              if (!this.musicPlaying) {
                music.muted = false;
                music.currentTime = 0;
                music
                  .play()
                  .then(() => {
                    this.musicPlaying = true;
                    document
                      .getElementById("musicToggle")
                      .classList.add("active");
                    const prompt = document.getElementById("musicPrompt");
                    if (prompt) prompt.remove();
                    console.log("Music started after user interaction");
                  })
                  .catch(() => {
                    console.error(
                      "Failed to play music even after interaction"
                    );
                  });
              }
            };

            // Listen for various user interactions
            document.addEventListener("click", enableAudio, { once: true });
            document.addEventListener("keydown", enableAudio, { once: true });
            document.addEventListener("touchstart", enableAudio, {
              once: true,
            });
            document.addEventListener("scroll", enableAudio, { once: true });
          });
      }
    };

    // Try to play immediately
    tryPlay();

    // Also try after a short delay (some browsers need this)
    setTimeout(tryPlay, 1000);

    // Try once more after page is fully loaded
    window.addEventListener("load", () => {
      setTimeout(tryPlay, 500);
    });
  }

  createMusicPrompt() {
    // Check if prompt already exists
    if (document.getElementById("musicPrompt")) return;

    const prompt = document.createElement("div");
    prompt.id = "musicPrompt";
    prompt.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: linear-gradient(135deg, rgba(255, 215, 0, 0.9), rgba(255, 105, 180, 0.9));
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            font-size: 16px;
            font-weight: 600;
            z-index: 1000;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
            animation: pulse 2s infinite;
            max-width: 300px;
            text-align: center;
        `;
    prompt.innerHTML = "🎵 Click anywhere to enable celebration music";

    // Add click handler to the prompt itself
    prompt.addEventListener("click", () => {
      const music = document.getElementById("celebrationMusic");
      music.muted = false;
      music.currentTime = 0;
      music
        .play()
        .then(() => {
          this.musicPlaying = true;
          document.getElementById("musicToggle").classList.add("active");
          prompt.remove();
          console.log("Music started from prompt click");
        })
        .catch(() => {
          console.error("Failed to play music from prompt");
        });
    });

    document.body.appendChild(prompt);

    // Auto-remove after 10 seconds (longer duration)
    setTimeout(() => {
      if (prompt.parentNode) {
        prompt.style.opacity = "0";
        prompt.style.transform = "translateY(20px)";
        setTimeout(() => {
          if (prompt.parentNode) prompt.remove();
        }, 300);
      }
    }, 10000);
  }

  triggerCelebration() {
    const januaryMessage = document.getElementById("januaryMessage");

    // Update message with current year
    januaryMessage.textContent = `✨ Happy New Year ${this.currentYear}! ✨`;

    januaryMessage.classList.add("show");

    for (let i = 0; i < 100; i++) {
      this.celebrationParticles.push(this.createCelebrationParticle());
    }

    setTimeout(() => {
      januaryMessage.classList.remove("show");
    }, 5000);
  }

  createCelebrationParticle() {
    const size = 3 + Math.random() * 5;
    const x = this.celebrationCanvas.width / 2;
    const y = this.celebrationCanvas.height / 2;
    const angle = Math.random() * Math.PI * 2;
    const velocity = 3 + Math.random() * 5;
    const opacity = 1;

    const colors = ["#FFD700", "#FFA500", "#FF6347", "#FF4500", "#32CD32"];
    const color = colors[Math.floor(Math.random() * colors.length)];

    return {
      x,
      y,
      vx: Math.cos(angle) * velocity,
      vy: Math.sin(angle) * velocity,
      size,
      opacity,
      color,
      gravity: 0.1,
      decay: 0.01 + Math.random() * 0.01,
    };
  }

  initCountdown() {
    const updateCountdown = () => {
      const now = Date.now();
      const elapsedInCycle = now - this.cycleStartTime;

      // Check if we need to transition to the next year (every 7 days)
      if (elapsedInCycle >= this.cycleDuration) {
        // Move to next year if within range (2027-2030)
        if (this.currentYear < 2030) {
          this.currentYear++;
        } else {
          // Reset to 2027 if we've reached 2030
          this.currentYear = 2027;
        }
        this.cycleStartTime = now;
        this.newYearReached = false;
        this.updateYearDisplay();
      }

      // Calculate remaining time in current 7-day cycle
      const remainingTime = this.cycleDuration - (now - this.cycleStartTime);

      if (remainingTime < 0 || this.newYearReached) {
        // New Year reached - show celebration
        document.getElementById("days").textContent = "00";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";

        if (!this.newYearReached) {
          this.newYearReached = true;
          this.triggerNewYearCelebration();
        }
        return;
      }

      // Calculate countdown components
      const days = Math.floor(remainingTime / (1000 * 60 * 60 * 24));
      const hours = Math.floor(
        (remainingTime % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );
      const minutes = Math.floor((remainingTime % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((remainingTime % (1000 * 60)) / 1000);

      // Update display
      document.getElementById("days").textContent = days
        .toString()
        .padStart(2, "0");
      document.getElementById("hours").textContent = hours
        .toString()
        .padStart(2, "0");
      document.getElementById("minutes").textContent = minutes
        .toString()
        .padStart(2, "0");
      document.getElementById("seconds").textContent = seconds
        .toString()
        .padStart(2, "0");

      // Update countdown label to show which year we're counting to
      const countdownLabel = document.querySelector(".countdown-label");
      if (countdownLabel) {
        countdownLabel.textContent = `Time until New Year ${this.currentYear}`;
      }
    };

    updateCountdown();
    setInterval(updateCountdown, 1000);
  }

  updateYearDisplay() {
    // Update the year display in the hero section
    const yearOld = document.getElementById("yearOld");
    const yearNew = document.getElementById("yearNew");
    const yearHighlight = document.querySelector(".year-highlight");

    if (yearOld && yearNew) {
      const previousYear = this.currentYear - 1;
      yearOld.textContent = previousYear.toString();
      yearNew.textContent = this.currentYear.toString();

      // Add transition animation
      yearOld.style.opacity = "1";
      yearOld.style.transform = "scale(1) rotateY(0deg)";

      setTimeout(() => {
        yearOld.style.opacity = "0.5";
        yearOld.style.transform = "scale(0.9)";
      }, 500);
    }

    if (yearHighlight) {
      yearHighlight.textContent = this.currentYear.toString();
    }

    // Update page title
    document.title = `Happy New Year ${this.currentYear} | Celebration`;

    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.content = `Happy New Year ${this.currentYear} - A spectacular celebration marking the transition from ${this.currentYear - 1} to ${this.currentYear}`;
    }

    // Update meta keywords
    const metaKeywords = document.querySelector('meta[name="keywords"]');
    if (metaKeywords) {
      metaKeywords.content = `New Year ${this.currentYear}, Celebration, Happy New Year, ${this.currentYear - 1} to ${this.currentYear}`;
    }

    // Update footer
    const footerText = document.querySelector(".footer-text");
    if (footerText) {
      footerText.textContent = `Wishing you a bright and successful ${this.currentYear} ✨`;
    }

    const footerCopy = document.querySelector(".footer-copy");
    if (footerCopy) {
      footerCopy.textContent = `© ${this.currentYear} New Year Celebration | Created by Milton`;
    }
  }

  // Fallback method for clipboard sharing
  fallbackToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => {
          this.showNotification("New Year wish copied to clipboard!");
        })
        .catch((error) => {
          console.error("Failed to copy text: ", error);
          this.showNotification("Failed to copy text. Please copy manually.");
        });
    } else {
      // Fallback for older browsers
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      textArea.style.left = "-999999px";
      textArea.style.top = "-999999px";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();

      try {
        const successful = document.execCommand("copy");
        if (successful) {
          this.showNotification("New Year wish copied to clipboard!");
        } else {
          this.showNotification("Failed to copy text. Please copy manually.");
        }
      } catch (err) {
        console.error("Fallback: Oops, unable to copy", err);
        this.showNotification("Failed to copy text. Please copy manually.");
      }

      document.body.removeChild(textArea);
    }
  }

  // Show notification instead of alert
  showNotification(message) {
    // Check if notification already exists
    let notification = document.getElementById("shareNotification");

    if (!notification) {
      notification = document.createElement("div");
      notification.id = "shareNotification";
      notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        font-size: 14px;
        z-index: 1000;
        opacity: 0;
        transition: opacity 0.3s ease;
      `;
      document.body.appendChild(notification);
    }

    notification.textContent = message;
    notification.style.opacity = "1";

    // Auto-hide after 3 seconds
    setTimeout(() => {
      notification.style.opacity = "0";
    }, 3000);
  }

  initEventListeners() {
    const celebrateBtn = document.getElementById("celebrateBtn");
    const shareBtn = document.getElementById("shareBtn");
    const musicToggle = document.getElementById("musicToggle");
    const snowToggle = document.getElementById("snowToggle");

    celebrateBtn.addEventListener("click", () => {
      const colors = ["#FFD700", "#FF69B4", "#00CED1", "#9B59B6", "#FF1493"];
      for (let i = 0; i < 3; i++) {
        setTimeout(() => {
          this.createFirework(
            Math.random() * this.fireworksCanvas.width,
            this.fireworksCanvas.height * 0.5,
            colors[Math.floor(Math.random() * colors.length)]
          );
        }, i * 200);
      }
      this.initConfetti();
    });

    shareBtn.addEventListener("click", () => {
      const shareData = {
        title: `Happy New Year ${this.currentYear}!`,
        text: `Wishing you a bright and successful ${this.currentYear}! 🎉✨`,
        url: window.location.href,
      };

      // Try to use the Web Share API first
      if (
        navigator.share &&
        navigator.canShare &&
        navigator.canShare(shareData)
      ) {
        navigator
          .share(shareData)
          .then(() => {
            console.log("Content shared successfully");
            this.showNotification("Thank you for sharing!");
          })
        .catch(() => {
          console.log("Error sharing content");
            // Fallback to clipboard if share fails
            this.fallbackToClipboard(shareData.text);
          });
      } else {
        // Fallback for browsers that don't support Web Share API
        this.fallbackToClipboard(shareData.text);
      }
    });

    musicToggle.addEventListener("click", () => {
      const music = document.getElementById("celebrationMusic");
      if (this.musicPlaying) {
        music.pause();
        musicToggle.classList.remove("active");
      } else {
        music.play().catch(() => {});
        musicToggle.classList.add("active");
      }
      this.musicPlaying = !this.musicPlaying;
    });

    snowToggle.addEventListener("click", () => {
      this.snowEnabled = !this.snowEnabled;
      snowToggle.classList.toggle("active");
    });
  }

  initQuoteCarousel() {
    const quotes = document.querySelectorAll(".quote");
    let currentQuote = 0;

    setInterval(() => {
      quotes[currentQuote].classList.remove("active");
      currentQuote = (currentQuote + 1) % quotes.length;
      quotes[currentQuote].classList.add("active");
    }, 4000);
  }

  startYearTransition() {
    const yearOld = document.getElementById("yearOld");

    setTimeout(() => {
      yearOld.style.opacity = "0";
      yearOld.style.transform = "scale(0.8) rotateY(90deg)";
    }, 2000);

    setTimeout(() => {
      yearOld.style.transform = "scale(0.8) rotateY(180deg)";
    }, 2500);
  }

  triggerNewYearCelebration() {
    // Massive fireworks explosion
    const colors = [
      "#FFD700",
      "#FF69B4",
      "#00CED1",
      "#9B59B6",
      "#FF1493",
      "#00FFFF",
      "#FF4500",
      "#32CD32",
    ];

    // Launch multiple fireworks sequences
    for (let wave = 0; wave < 3; wave++) {
      setTimeout(() => {
        for (let i = 0; i < 5; i++) {
          setTimeout(() => {
            this.createFirework(
              Math.random() * this.fireworksCanvas.width,
              this.fireworksCanvas.height * (0.2 + Math.random() * 0.4),
              colors[Math.floor(Math.random() * colors.length)]
            );
          }, i * 150);
        }
      }, wave * 500);
    }

    // Multiple confetti bursts
    for (let burst = 0; burst < 2; burst++) {
      setTimeout(() => {
        this.initConfetti();
      }, burst * 1500);
    }

    // Update page title and subtitle with dynamic year
    const subtitle = document.querySelector(".subtitle");
    if (subtitle) {
      subtitle.textContent = `🎉 HAPPY NEW YEAR ${this.currentYear}! 🎉`;
      subtitle.style.fontSize = "clamp(1.5rem, 4vw, 2.5rem)";
      subtitle.style.background =
        "linear-gradient(135deg, #FFD700, #FF69B4, #00FFFF)";
      subtitle.style.webkitBackgroundClip = "text";
      subtitle.style.webkitTextFillColor = "transparent";
      subtitle.style.backgroundClip = "text";
      subtitle.style.animation = "pulse 0.5s ease-in-out infinite";
    }

    // Update countdown label with dynamic year
    const countdownLabel = document.querySelector(".countdown-label");
    if (countdownLabel) {
      countdownLabel.textContent = `✨ ${this.currentYear} HAS ARRIVED! ✨`;
      countdownLabel.style.fontSize = "1.3rem";
    }

    // Play celebration music if enabled
    if (this.musicPlaying) {
      const music = document.getElementById("celebrationMusic");
      music.currentTime = 0;
      music.play().catch(() => {});
    }

    // Add celebration message
    const heroSection = document.querySelector(".hero-section");
    if (heroSection) {
      const celebrationMsg = document.createElement("div");
      celebrationMsg.className = "celebration-message";
      celebrationMsg.innerHTML = `
                <h2 style="
                    font-family: 'Orbitron', sans-serif;
                    font-size: clamp(1.5rem, 4vw, 3rem);
                    background: linear-gradient(135deg, #FFD700, #FF69B4);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    text-shadow: 0 0 30px rgba(255, 215, 0, 0.5);
                    margin: 2rem 0;
                    animation: pulse 1s ease-in-out infinite;
                ">
                    🎊 WELCOME ${this.currentYear}! 🎊
                </h2>
            `;
      heroSection.appendChild(celebrationMsg);
    }
  }

  animate() {
    this.fireworksCtx.clearRect(
      0,
      0,
      this.fireworksCanvas.width,
      this.fireworksCanvas.height
    );
    this.particlesCtx.clearRect(
      0,
      0,
      this.particlesCanvas.width,
      this.particlesCanvas.height
    );
    this.snowCtx.clearRect(0, 0, this.snowCanvas.width, this.snowCanvas.height);
    this.celebrationCtx.clearRect(
      0,
      0,
      this.celebrationCanvas.width,
      this.celebrationCanvas.height
    );

    this.animateFireworks();
    this.animateParticles();
    this.animateConfetti();
    this.animateSnow();
    this.animateCelebrationParticles();

    requestAnimationFrame(() => this.animate());
  }

  animateFireworks() {
    this.fireworksCtx.save();
    for (let i = this.fireworks.length - 1; i >= 0; i--) {
      const firework = this.fireworks[i];

      firework.x += firework.vx;
      firework.y += firework.vy;
      firework.vy += firework.gravity;
      firework.alpha -= firework.decay;

      if (firework.alpha <= 0) {
        this.fireworks.splice(i, 1);
        continue;
      }

      this.fireworksCtx.globalAlpha = firework.alpha;
      this.fireworksCtx.fillStyle = firework.color;
      this.fireworksCtx.shadowBlur = 5;
      this.fireworksCtx.shadowColor = firework.color;

      // Handle different firework sizes
      const size = firework.size || 2;

      // Draw trail effect for willow fireworks
      if (firework.trail) {
        firework.trail.forEach((point, index) => {
          this.fireworksCtx.globalAlpha = point.alpha * firework.alpha;
          this.fireworksCtx.beginPath();
          this.fireworksCtx.arc(
            point.x,
            point.y,
            size * (1 - index * 0.15),
            0,
            Math.PI * 2
          );
          this.fireworksCtx.fill();
        });

        // Update trail positions
        firework.trail.unshift({ x: firework.x, y: firework.y, alpha: 1 });
        if (firework.trail.length > 5) {
          firework.trail.pop();
        }
      }

      // Draw the main particle
      this.fireworksCtx.globalAlpha = firework.alpha;
      this.fireworksCtx.beginPath();
      this.fireworksCtx.arc(firework.x, firework.y, size, 0, Math.PI * 2);
      this.fireworksCtx.fill();
    }
    this.fireworksCtx.restore();
  }

  animateParticles() {
    this.particlesCtx.save();
    for (const particle of this.particles) {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.alpha += Math.sin(Date.now() * particle.twinkleSpeed) * 0.01;

      if (particle.x < 0) particle.x = this.particlesCanvas.width;
      if (particle.x > this.particlesCanvas.width) particle.x = 0;
      if (particle.y < 0) particle.y = this.particlesCanvas.height;
      if (particle.y > this.particlesCanvas.height) particle.y = 0;

      this.particlesCtx.globalAlpha = Math.max(
        0.1,
        Math.min(0.8, particle.alpha)
      );
      this.particlesCtx.fillStyle = "#FFFFFF";
      this.particlesCtx.shadowBlur = 4;
      this.particlesCtx.shadowColor = "#FFD700";
      this.particlesCtx.beginPath();
      this.particlesCtx.arc(
        particle.x,
        particle.y,
        particle.radius,
        0,
        Math.PI * 2
      );
      this.particlesCtx.fill();
    }
    this.particlesCtx.restore();
  }

  animateConfetti() {
    this.particlesCtx.save();
    for (let i = this.confetti.length - 1; i >= 0; i--) {
      const confetti = this.confetti[i];

      confetti.x += confetti.vx;
      confetti.y += confetti.vy;
      confetti.rotation += confetti.rotationSpeed;
      confetti.vy += 0.08;

      if (confetti.y > this.particlesCanvas.height + 20) {
        this.confetti.splice(i, 1);
        continue;
      }

      this.particlesCtx.translate(confetti.x, confetti.y);
      this.particlesCtx.rotate((confetti.rotation * Math.PI) / 180);
      this.particlesCtx.globalAlpha = confetti.alpha;
      this.particlesCtx.fillStyle = confetti.color;
      this.particlesCtx.shadowBlur = 2;
      this.particlesCtx.shadowColor = confetti.color;
      this.particlesCtx.fillRect(
        -confetti.size / 2,
        -confetti.size / 2,
        confetti.size,
        confetti.size
      );
      this.particlesCtx.setTransform(1, 0, 0, 1, 0, 0);
    }
    this.particlesCtx.restore();
  }

  animateSnow() {
    if (!this.snowEnabled) return;

    this.snowCtx.save();
    for (const flake of this.snowflakes) {
      const time = Date.now() * 0.001;

      // Apply natural falling motion with gentle acceleration
      flake.y += flake.speed * (1 + flake.y * 0.0001);

      // Calculate sway motion based on time and sway properties
      const swayAmplitude = 0.3 + flake.size * 0.1;
      flake.x +=
        flake.drift +
        Math.sin(time * flake.swaySpeed + flake.swayOffset) * swayAmplitude;

      flake.rotation += flake.rotationSpeed;

      // Recycle snowflakes when they go off-screen
      if (flake.y > this.snowCanvas.height + 20) {
        // Reset snowflake to upper side based on its origin
        flake.fromLeftSide = !flake.fromLeftSide; // Alternate sides for recycling
        if (flake.fromLeftSide) {
          flake.x = -20;
        } else {
          flake.x = this.snowCanvas.width + 20;
        }
        flake.y = Math.random() * (this.snowCanvas.height * 0.2); // Top 20%
        flake.spawnTime = Date.now();
        flake.opacity = 0.5 + Math.random() * 0.5;
        flake.speed = 0.3 + Math.random() * 0.8;
        flake.rotation = Math.random() * 360;
      }

      // Handle horizontal boundaries - keep snowflakes within view or recycle
      if (flake.x > this.snowCanvas.width + 20 || flake.x < -20) {
        // Reset to opposite side at the top
        flake.fromLeftSide = !flake.fromLeftSide;
        if (flake.fromLeftSide) {
          flake.x = -20;
        } else {
          flake.x = this.snowCanvas.width + 20;
        }
        flake.y = Math.random() * (this.snowCanvas.height * 0.2);
        flake.spawnTime = Date.now();
      }

      // Draw snowflake with appropriate opacity and shadow
      this.snowCtx.translate(flake.x, flake.y);
      this.snowCtx.rotate((flake.rotation * Math.PI) / 180);

      // Gradually increase opacity for newly spawned snowflakes
      const spawnDuration = 1000; // 1 second fade-in
      const timeSinceSpawn = Date.now() - flake.spawnTime;
      const currentOpacity =
        timeSinceSpawn < spawnDuration
          ? flake.opacity * (timeSinceSpawn / spawnDuration)
          : flake.opacity;

      this.snowCtx.globalAlpha = currentOpacity;
      this.snowCtx.fillStyle = flake.color;
      this.snowCtx.shadowBlur = flake.size * 1.5;
      this.snowCtx.shadowColor = flake.color;
      this.drawSnowflakePattern(flake.size, flake.color);
      this.snowCtx.setTransform(1, 0, 0, 1, 0, 0);
    }
    this.snowCtx.restore();
  }

  drawSnowflakePattern(size, color) {
    const ctx = this.snowCtx;

    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate((Math.PI / 3) * i);

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -size);
      ctx.strokeStyle = color;
      ctx.lineWidth = size * 0.12;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, -size * 0.3);
      ctx.lineTo(-size * 0.25, -size * 0.5);
      ctx.strokeStyle = color;
      ctx.lineWidth = size * 0.08;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(0, -size * 0.5);
      ctx.lineTo(size * 0.25, -size * 0.7);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, -size * 0.6, size * 0.08, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      ctx.restore();
    }

    ctx.beginPath();
    ctx.arc(0, 0, size * 0.15, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  }

  animateCelebrationParticles() {
    this.celebrationCtx.save();
    for (let i = this.celebrationParticles.length - 1; i >= 0; i--) {
      const particle = this.celebrationParticles[i];

      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += particle.gravity;
      particle.opacity -= particle.decay;

      if (particle.opacity <= 0) {
        this.celebrationParticles.splice(i, 1);
        continue;
      }

      this.celebrationCtx.globalAlpha = particle.opacity;
      this.celebrationCtx.fillStyle = particle.color;
      this.celebrationCtx.shadowBlur = 5;
      this.celebrationCtx.shadowColor = particle.color;
      this.celebrationCtx.beginPath();
      this.celebrationCtx.arc(
        particle.x,
        particle.y,
        particle.size,
        0,
        Math.PI * 2
      );
      this.celebrationCtx.fill();
    }
    this.celebrationCtx.restore();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new NewYearCelebration();
});
