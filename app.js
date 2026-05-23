// app.js - Cinematic Model Context Protocol (MCP) Educational Website (Optimized)

document.addEventListener("DOMContentLoaded", () => {
    // Global Visibility States
    let isTabVisible = true;
    let isAmbientActive = true;
    let isFlowActive = false;

    // Monitor tab focus to pause animation loops globally
    document.addEventListener("visibilitychange", () => {
        isTabVisible = !document.hidden;
    });

    // ----------------------------------------------------
    // 1. PRELOADER & INITIAL REVEALS
    // ----------------------------------------------------
    const loader = document.getElementById("loader");
    const loaderText = document.querySelector(".loader-text");
    const loaderBar = document.querySelector(".loader-bar");
    const lCanvas = document.getElementById("loader-canvas");
    const lCtx = lCanvas.getContext("2d");

    const loaderStages = [
        "Initializing MCP Experience...",
        "Connecting Node Protocol Bridges...",
        "Synchronizing Host Interfaces...",
        "Ready to Explore."
    ];

    let currentStage = 0;
    const stageInterval = setInterval(() => {
        if (currentStage < loaderStages.length - 1) {
            currentStage++;
            loaderText.textContent = loaderStages[currentStage];
        }
    }, 350);

    // Preloader Particle System
    let loaderCanvasActive = true;
    let lParticles = [];
    let lAnimationId;

    function resizeLoaderCanvas() {
        if (!lCanvas) return;
        lCanvas.width = window.innerWidth;
        lCanvas.height = window.innerHeight;
    }
    resizeLoaderCanvas();
    window.addEventListener("resize", resizeLoaderCanvas);

    class LoaderParticle {
        constructor() {
            this.x = Math.random() * lCanvas.width;
            this.y = Math.random() * lCanvas.height;
            this.size = Math.random() * 2 + 1;
            this.speedX = (Math.random() - 0.5) * 1.2;
            this.speedY = (Math.random() - 0.5) * 1.2;
            this.color = Math.random() > 0.5 ? "rgba(157, 78, 221, 0.45)" : "rgba(0, 245, 212, 0.45)";
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            if (this.x < 0 || this.x > lCanvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > lCanvas.height) this.speedY *= -1;
        }
        draw() {
            lCtx.beginPath();
            lCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            lCtx.fillStyle = this.color;
            lCtx.fill();
        }
    }

    // Populate particles
    const lParticleCount = window.innerWidth < 768 ? 20 : 50;
    for (let i = 0; i < lParticleCount; i++) {
        lParticles.push(new LoaderParticle());
    }

    function animateLoaderParticles() {
        if (!loaderCanvasActive || !isTabVisible) return;
        lCtx.clearRect(0, 0, lCanvas.width, lCanvas.height);
        lCtx.fillStyle = "#010004";
        lCtx.fillRect(0, 0, lCanvas.width, lCanvas.height);

        lParticles.forEach(p => {
            p.update();
            p.draw();
        });
        lAnimationId = requestAnimationFrame(animateLoaderParticles);
    }
    animateLoaderParticles();

    function removeLoader() {
        clearInterval(stageInterval);
        loaderText.textContent = "Protocol Established!";
        loaderBar.style.width = "100%";
        
        setTimeout(() => {
            gsap.to(loader, {
                opacity: 0,
                duration: 0.7,
                ease: "power2.out",
                onComplete: () => {
                    loader.style.display = "none";
                    loaderCanvasActive = false;
                    cancelAnimationFrame(lAnimationId);
                    window.removeEventListener("resize", resizeLoaderCanvas);
                    triggerHeroAnimations();
                }
            });
        }, 500);
    }

    if (document.readyState === "complete") {
        removeLoader();
    } else {
        window.addEventListener("load", removeLoader);
    }

    // Backup trigger (timeout)
    setTimeout(() => {
        if (loader.style.display !== "none") {
            removeLoader();
        }
    }, 2500);

    function triggerHeroAnimations() {
        const tl = gsap.timeline();
        tl.to(".badge-container", { opacity: 1, duration: 0.5, ease: "power2.out" })
          .to(".hero-title .word", {
              opacity: 1,
              y: 0,
              duration: 0.7,
              stagger: 0.12,
              ease: "back.out(1.5)"
          }, "-=0.25")
          .to(".hero-subheading", {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power3.out"
          }, "-=0.45")
          .to(".hero-subtitle", {
              opacity: 1,
              y: 0,
              duration: 0.6,
              ease: "power3.out"
          }, "-=0.5")
          .to(".hero-actions", {
              opacity: 1,
              y: 0,
              duration: 0.5,
              ease: "power3.out"
          }, "-=0.5");
    }

    // ----------------------------------------------------
    // 2. SMOOTH SCROLLING (LENIS)
    // ----------------------------------------------------
    const lenis = new Lenis({
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.5
    });

    lenis.on("scroll", ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Anchor smooth links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function(e) {
            e.preventDefault();
            const targetId = this.getAttribute("href");
            if (targetId === "#") return;
            const target = document.querySelector(targetId);
            if (target) {
                lenis.scrollTo(target);
            }
        });
    });

    // ----------------------------------------------------
    // 3. BACKGROUND CANVAS PARTICLE SYSTEM
    // ----------------------------------------------------
    const ambientCanvas = document.getElementById("ambient-canvas");
    const ctx = ambientCanvas.getContext("2d");

    let particles = [];
    let mouse = { x: null, y: null, radius: 150 };
    const isMobile = window.innerWidth < 768;

    function resizeCanvas() {
        ambientCanvas.width = window.innerWidth;
        ambientCanvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Desktop cursor interaction only
    if (!isMobile) {
        window.addEventListener("mousemove", (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });

        window.addEventListener("mouseleave", () => {
            mouse.x = null;
            mouse.y = null;
        });
    }

    class Particle {
        constructor() {
            this.x = Math.random() * ambientCanvas.width;
            this.y = Math.random() * ambientCanvas.height;
            this.size = Math.random() * 1.5 + 1;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.color = Math.random() > 0.5 ? "rgba(157, 78, 221, 0.3)" : "rgba(0, 245, 212, 0.2)";
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.fill();
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x < 0 || this.x > ambientCanvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > ambientCanvas.height) this.speedY *= -1;

            // Apply push force if cursor is active (Desktop only)
            if (!isMobile && mouse.x != null && mouse.y != null) {
                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                if (distance < mouse.radius) {
                    let force = (mouse.radius - distance) / mouse.radius;
                    let directionX = dx / distance;
                    let directionY = dy / distance;
                    this.x -= directionX * force * 3;
                    this.y -= directionY * force * 3;
                }
            }
        }
    }

    function initParticles() {
        particles = [];
        const currentMobile = window.innerWidth < 768;
        const particleCount = currentMobile ? 25 : Math.min(Math.floor((window.innerWidth * window.innerHeight) / 16000), 70);
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }
    initParticles();
    window.addEventListener("resize", initParticles);

    // Setup viewport observer to pause background rendering when out of sight
    const ambientObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            isAmbientActive = entry.isIntersecting;
        });
    }, { threshold: 0.05 });

    const heroSection = document.getElementById("hero");
    if (heroSection) {
        ambientObserver.observe(heroSection);
    }

    function animateParticles() {
        if (isAmbientActive && isTabVisible) {
            ctx.clearRect(0, 0, ambientCanvas.width, ambientCanvas.height);
            
            // Background Radial Glow
            const grad = ctx.createRadialGradient(
                ambientCanvas.width / 2, ambientCanvas.height / 2, 50,
                ambientCanvas.width / 2, ambientCanvas.height / 2, ambientCanvas.width * 0.8
            );
            grad.addColorStop(0, "#080416");
            grad.addColorStop(1, "#020106");
            ctx.fillStyle = grad;
            ctx.fillRect(0, 0, ambientCanvas.width, ambientCanvas.height);

            // Render stars
            particles.forEach(p => {
                p.update();
                p.draw();
            });

            // Draw line constellations (Skip on mobile for substantial O(N^2) CPU savings)
            if (!isMobile) {
                const len = particles.length;
                for (let i = 0; i < len; i++) {
                    for (let j = i + 1; j < len; j++) {
                        let dx = particles[i].x - particles[j].x;
                        let dy = particles[i].y - particles[j].y;
                        let dist = Math.sqrt(dx * dx + dy * dy);
                        if (dist < 90) {
                            ctx.beginPath();
                            ctx.moveTo(particles[i].x, particles[i].y);
                            ctx.lineTo(particles[j].x, particles[j].y);
                            ctx.strokeStyle = `rgba(157, 78, 221, ${0.12 * (1 - dist / 90)})`;
                            ctx.lineWidth = 0.5;
                            ctx.stroke();
                        }
                    }
                }
            }
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // ----------------------------------------------------
    // 4. SECTION 3: ENTER MCP CONNECTIONS CANVAS
    // ----------------------------------------------------
    const flowCanvas = document.getElementById("flow-particles-canvas");
    const fCtx = flowCanvas.getContext("2d");
    let flowParticles = [];

    function resizeFlowCanvas() {
        const rect = flowCanvas.parentElement.getBoundingClientRect();
        flowCanvas.width = rect.width;
        flowCanvas.height = rect.height;
    }
    resizeFlowCanvas();
    window.addEventListener("resize", resizeFlowCanvas);

    class FlowParticle {
        constructor(startX, startY, endX, endY, color) {
            this.startX = startX;
            this.startY = startY;
            this.endX = endX;
            this.endY = endY;
            this.x = startX;
            this.y = startY;
            this.progress = 0;
            this.speed = Math.random() * 0.012 + 0.008;
            this.size = Math.random() * 2 + 2;
            this.color = color;
        }

        draw() {
            fCtx.beginPath();
            fCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            fCtx.fillStyle = this.color;
            fCtx.fill();
        }

        update() {
            this.progress += this.speed;
            if (this.progress >= 1) {
                this.progress = 0;
                this.x = this.startX;
                this.y = this.startY;
            } else {
                const cx = (this.startX + this.endX) / 2;
                const cy = (this.startY + this.endY) / 2 - 30; // bezier control offset
                const t = this.progress;
                this.x = (1 - t) * (1 - t) * this.startX + 2 * (1 - t) * t * cx + t * t * this.endX;
                this.y = (1 - t) * (1 - t) * this.startY + 2 * (1 - t) * t * cy + t * t * this.endY;
            }
        }
    }

    function initFlowAnimation() {
        flowParticles = [];
        const userActor = document.querySelector(".user-actor");
        const aiActor = document.querySelector(".ai-actor");
        const mcpBridgeNode = document.querySelector(".mcp-core-node");
        const systemNodes = document.querySelectorAll(".system-node");

        if (!userActor || !aiActor || !mcpBridgeNode) return;

        const parentRect = flowCanvas.getBoundingClientRect();
        const getCenterCoords = (el) => {
            const r = el.getBoundingClientRect();
            return {
                x: r.left - parentRect.left + r.width / 2,
                y: r.top - parentRect.top + r.height / 2
            };
        };

        const userCoords = getCenterCoords(userActor);
        const aiCoords = getCenterCoords(aiActor);
        const mcpCoords = getCenterCoords(mcpBridgeNode);

        // Limit connection particles on mobile
        const quantityUser = isMobile ? 2 : 4;
        const quantityMcp = isMobile ? 1 : 2;

        // User to AI Flow
        for (let i = 0; i < quantityUser; i++) {
            setTimeout(() => {
                flowParticles.push(new FlowParticle(userCoords.x, userCoords.y, aiCoords.x, aiCoords.y, "#3a86ff"));
            }, i * 600);
        }

        // AI to MCP Flow
        for (let i = 0; i < quantityUser; i++) {
            setTimeout(() => {
                flowParticles.push(new FlowParticle(aiCoords.x, aiCoords.y, mcpCoords.x, mcpCoords.y, "#9d4edd"));
            }, i * 600 + 300);
        }

        // MCP to Systems Flow
        systemNodes.forEach((node, index) => {
            const sysCoords = getCenterCoords(node);
            for (let i = 0; i < quantityMcp; i++) {
                setTimeout(() => {
                    flowParticles.push(new FlowParticle(mcpCoords.x, mcpCoords.y, sysCoords.x, sysCoords.y, "#00f5d4"));
                }, i * 1000 + (index * 200));
            }
        });
    }

    setTimeout(() => {
        resizeFlowCanvas();
        initFlowAnimation();
    }, 800);

    window.addEventListener("resize", () => {
        resizeFlowCanvas();
        initFlowAnimation();
    });

    // Observer to pause flow animations when Section 3 is out of viewport
    const flowObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            isFlowActive = entry.isIntersecting;
        });
    }, { threshold: 0.05 });

    const magicSection = document.getElementById("magic");
    if (magicSection) {
        flowObserver.observe(magicSection);
    }

    function animateFlowParticles() {
        if (isFlowActive && isTabVisible) {
            fCtx.clearRect(0, 0, flowCanvas.width, flowCanvas.height);
            flowParticles.forEach(p => {
                p.update();
                p.draw();
            });
        }
        requestAnimationFrame(animateFlowParticles);
    }
    animateFlowParticles();

    // ----------------------------------------------------
    // 5. SECTION 4: PINNED HOW IT WORKS ANIMATION
    // ----------------------------------------------------
    gsap.registerPlugin(ScrollTrigger);

    // Apply ScrollTrigger Pin ONLY on desktop displays (min-width: 768px)
    // This removes viewport jumps and layout stuttering on mobile address bar resizes
    let mm = gsap.matchMedia();
    mm.add("(min-width: 768px)", () => {
        ScrollTrigger.create({
            trigger: ".works-split-container",
            start: "top top+=120",
            end: "bottom bottom",
            pin: ".works-visual-column",
            scrub: true
        });
    });

    // Link steps scroll indicators to SVG sparks
    const steps = document.querySelectorAll(".step-card");
    const spark = document.getElementById("spark");
    const consoleOutput = document.querySelector(".output-console");

    const nodeCoords = {
        user: { x: 200, y: 60 },
        ai: { x: 100, y: 200 },
        mcp: { x: 200, y: 310 },
        server: { x: 300, y: 200 }
    };

    const logs = [
        "> User: \"Create lead in Salesforce...\"\n> AI: Parsing natural language tokens...",
        "> AI Request matches tool schema.\n> Routing context query to local MCP Client...",
        "> MCP client establishing IPC/STDIO pipe...\n> Sending tool execution payload to Salesforce Server...",
        "> Salesforce Server: Lead created successfully.\n> Passing payload block back to Client -> AI...",
    ];

    steps.forEach((step, index) => {
        ScrollTrigger.create({
            trigger: step,
            start: "top 60%",
            end: "bottom 60%",
            onEnter: () => activateStep(index),
            onEnterBack: () => activateStep(index),
        });
    });

    function animateSparkOnPath(pathId, color) {
        gsap.killTweensOf(spark);
        gsap.set(spark, { opacity: 1, fill: color });
        
        let start = { x: 0, y: 0 };
        let end = { x: 0, y: 0 };

        if (pathId === "#path-user-to-ai") {
            start = nodeCoords.user;
            end = nodeCoords.ai;
        } else if (pathId === "#path-ai-to-mcp") {
            start = nodeCoords.ai;
            end = nodeCoords.mcp;
        } else if (pathId === "#path-mcp-to-server") {
            start = nodeCoords.mcp;
            end = nodeCoords.server;
        }

        gsap.fromTo(spark, 
            { attr: { cx: start.x, cy: start.y } },
            { 
                attr: { cx: end.x, cy: end.y }, 
                duration: 1.1, 
                ease: "power1.inOut", 
                repeat: -1 
            }
        );
    }

    function animateStep4Return() {
        gsap.killTweensOf(spark);
        const tl = gsap.timeline({ repeat: -1 });
        tl.set(spark, { opacity: 1, fill: "#ff007f", attr: { cx: nodeCoords.server.x, cy: nodeCoords.server.y } })
          .to(spark, { attr: { cx: nodeCoords.mcp.x, cy: nodeCoords.mcp.y }, duration: 0.5, ease: "power1.inOut" })
          .to(spark, { attr: { cx: nodeCoords.ai.x, cy: nodeCoords.ai.y }, duration: 0.5, ease: "power1.inOut" })
          .to(spark, { attr: { cx: nodeCoords.user.x, cy: nodeCoords.user.y }, duration: 0.7, ease: "power2.out" })
          .to(spark, { opacity: 0, duration: 0.2 });
    }

    function activateStep(index) {
        steps.forEach((s, idx) => {
            if (idx === index) {
                s.classList.add("active");
            } else {
                s.classList.remove("active");
            }
        });

        if (consoleOutput) {
            consoleOutput.innerHTML = logs[index].replace(/\n/g, "<br>");
        }

        if (index === 0) {
            animateSparkOnPath("#path-user-to-ai", "#3a86ff");
        } else if (index === 1) {
            animateSparkOnPath("#path-ai-to-mcp", "#9d4edd");
        } else if (index === 2) {
            animateSparkOnPath("#path-mcp-to-server", "#00f5d4");
        } else if (index === 3) {
            animateStep4Return();
        }
    }

    activateStep(0);

    // ----------------------------------------------------
    // 6. SECTION 5 & 10: 3D CARD PARALLAX TILT
    // ----------------------------------------------------
    // Bind mouse tilts ONLY on desktop to conserve mobile CPU capacity
    if (!isMobile) {
        const cards = document.querySelectorAll(".real-life-card, .profile-card");
        cards.forEach(card => {
            card.addEventListener("mousemove", (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                card.style.setProperty("--mouse-x", `${x}px`);
                card.style.setProperty("--mouse-y", `${y}px`);

                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -10; // max tilt 10deg
                const rotateY = ((x - centerX) / centerX) * 10;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            });

            card.addEventListener("mouseleave", () => {
                card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            });
        });
    }

    // ----------------------------------------------------
    // 7. SECTION 6: EXPLAINED LIKE A 10-YEAR-OLD (INTERACTIVE UNLOCK)
    // ----------------------------------------------------
    const unlockBtn = document.getElementById("unlock-btn");
    const mcpKey = document.getElementById("mcp-key");
    const doorBg = document.getElementById("door-bg");
    const keyholeTop = document.getElementById("keyhole-top");
    const keyholeBottom = document.getElementById("keyhole-bottom");
    const lockLabel = document.getElementById("lock-label");
    const kidRobot = document.getElementById("kid-robot");
    const unlockedConnections = document.getElementById("unlocked-connections");

    let isUnlocked = false;

    if (unlockBtn) {
        unlockBtn.addEventListener("click", () => {
            if (isUnlocked) return;
            isUnlocked = true;

            unlockBtn.disabled = true;
            unlockBtn.textContent = "⚙️ Unlocking AI System...";

            const tl = gsap.timeline();

            tl.to(mcpKey, {
                x: 100,
                y: 90,
                duration: 1.0,
                ease: "power2.inOut"
            })
            .to(mcpKey, {
                transformOrigin: "20px 20px",
                rotate: 90,
                duration: 0.4,
                ease: "power1.inOut"
            })
            .to(doorBg, {
                x: "+=5",
                yoyo: true,
                repeat: 5,
                duration: 0.05,
                stroke: "#00f5d4",
                fill: "rgba(0, 245, 212, 0.05)"
            })
            .to([keyholeTop, keyholeBottom], {
                fill: "#00f5d4",
                duration: 0.2
            }, "-=0.35")
            .to(lockLabel, {
                text: "SYSTEM DECRYPTED",
                fill: "#00f5d4",
                duration: 0.25
            })
            .to(kidRobot, {
                opacity: 1,
                scale: 1.15,
                transformOrigin: "25px 20px",
                duration: 0.7,
                ease: "back.out(1.5)"
            })
            .to(unlockedConnections, {
                opacity: 1,
                duration: 0.5,
                onComplete: () => {
                    unlockBtn.textContent = "🎉 AI is Connected!";
                    unlockBtn.classList.remove("btn-secondary");
                    unlockBtn.classList.add("btn-primary");
                }
            });
        });
    }

    // ----------------------------------------------------
    // 8. SECTION 8: ROADMAP DRAWING PATH & TIMELINE
    // ----------------------------------------------------
    const timelineItems = document.querySelectorAll(".timeline-item");
    const progressBar = document.querySelector(".timeline-progress-bar");

    timelineItems.forEach((item, index) => {
        ScrollTrigger.create({
            trigger: item,
            start: "top 70%",
            end: "bottom 70%",
            onEnter: () => {
                item.classList.add("active");
                updateProgressBar();
            },
            onLeaveBack: () => {
                item.classList.remove("active");
                updateProgressBar();
            }
        });
    });

    function updateProgressBar() {
        if (!progressBar) return;
        const activeItems = document.querySelectorAll(".timeline-item.active");
        const totalItems = timelineItems.length;
        const progressPercentage = (activeItems.length / totalItems) * 100;
        
        // GPU-Optimized: Animate scaleY instead of height to prevent expensive layout shifts
        gsap.to(progressBar, {
            scaleY: progressPercentage / 100,
            duration: 0.35,
            ease: "power2.out"
        });
    }

    // ----------------------------------------------------
    // 9. SECTION 9: LINKEDIN SHARE POPUP
    // ----------------------------------------------------
    const shareBtn = document.getElementById("linkedin-share-btn");
    const toast = document.getElementById("share-toast");

    if (shareBtn) {
        shareBtn.addEventListener("click", () => {
            const shareUrl = "https://www.linkedin.com/sharing/share-offsite/?url=" + encodeURIComponent("https://modelcontextprotocol.io");
            window.open(shareUrl, "_blank", "width=600,height=600");

            if (toast && navigator.clipboard) {
                navigator.clipboard.writeText("https://modelcontextprotocol.io").then(() => {
                    toast.classList.remove("toast-hidden");
                    toast.classList.add("toast-visible");

                    setTimeout(() => {
                        toast.classList.remove("toast-visible");
                        toast.classList.add("toast-hidden");
                    }, 2500);
                });
            }
        });
    }
});
