// Mobile Menu Toggle
const menuIcon = document.getElementById("menu-icon");
const navbar = document.querySelector("nav");

if (menuIcon && navbar) {
    menuIcon.onclick = () => {
        navbar.classList.toggle("active");
    };
}

// Persistent Light/Dark Theme Switcher
const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);
updateThemeIcon(savedTheme);

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme");
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("portfolio-theme", next);
        updateThemeIcon(next);
        const note = next === "light"
            ? "Theme switched to Light Mode (Daylight View)"
            : "Theme switched to Dark Mode (Low-Glare View)";
        showToast(note);
    });
}

function updateThemeIcon(theme) {
    if (!themeToggle) return;
    themeToggle.innerHTML = theme === "dark"
        ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';
}

// Scroll Progress Feedback Indicator
window.addEventListener("scroll", () => {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${percent}%`;
});

// Toast Feedback Helper
function showToast(message) {
    let toast = document.getElementById("toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        toast.className = "toast";
        document.body.appendChild(toast);
    }
    toast.innerHTML = `<i class="fas fa-check-circle"></i> <span>${message}</span>`;
    toast.classList.add("show");
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => {
        toast.classList.remove("show");
    }, 2800);
}

// Projects Filter (projects.html)
const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.getAttribute("data-filter");

        projectCards.forEach((card) => {
            const categories = (card.getAttribute("data-category") || "").split(" ");
            card.style.display = (filter === "all" || categories.includes(filter)) ? "block" : "none";
        });
    });
});

// Project Case Study Modal (projects.html)
const projectDetails = {
    datathon: {
        title: "MDIT x DOSM Datathon 2025 — Malaysia Labour Market Dashboard",
        role: "Data Analyst & Dashboard Designer (Team Star Platinum • Supervised by Dr. Zahriah Binti Othman)",
        stack: "Microsoft Power BI • Excel Data Cleaning • OpenDOSM & MOHE Graduate Tracer Datasets",
        summary: "Analyzed multi-year graduate employability and labour force datasets (2010–2025) for the Malaysia Data Innovation Talent x DOSM Datathon 2025 under SDG 8 (Decent Work & Economic Growth).",
        highlights: [
            "Cleaned and reconciled longitudinal MOHE Graduate Tracer Study records with OpenDOSM national employment indicators.",
            "Built a 3-view interactive Power BI dashboard (Home, Labour Force, Employability) with dynamic year, state, and field-of-study filters.",
            "Highlighted key structural insights: youth unemployment (11.44% for ages 15–24 vs. 3.04% national rate) and a 31% graduate field-of-study mismatch."
        ]
    },
    skillbridge: {
        title: "SkillBridge AI — Micro-Internship & Career Platform",
        role: "Full-Stack Developer & Milestone Module Lead (Workshop II, UTeM)",
        stack: "Next.js 16 • React 19 • TypeScript • Tailwind CSS • Supabase PostgreSQL",
        summary: "A student-industry matching platform enabling university students to discover short-term micro-internships, hackathons, and employer-verified skill milestones.",
        highlights: [
            "Engineered normalized PostgreSQL schemas with Row-Level Security (RLS) policies in Supabase.",
            "Designed the end-to-end Application Tracker and Milestone Tracker workflow separating career goals from active internship deliverables.",
            "Built responsive UI components prioritizing clear status visibility and immediate user feedback."
        ]
    },
    savings: {
        title: "Personal Allowance & Savings Tracker (Android + Web)",
        role: "Mobile & Full-Stack Developer",
        stack: "Kotlin • Android Studio XML • Supabase • HTML/CSS/JS",
        summary: "A dual-platform personal finance tracker built to log allowances, monitor category spending limits, and calculate goal progress.",
        highlights: [
            "Developed native Android multi-activity navigation using explicit intents and real-time balance summaries.",
            "Connected a companion web dashboard backed by Supabase relational tables for persistent cross-device access.",
            "Designed high-contrast summary cards for quick recognition of monthly savings targets."
        ]
    },
    court: {
        title: "Campus Futsal & Badminton Court Booking App",
        role: "UI/UX & Mobile System Designer",
        stack: "Kotlin • Figma • Calendar API Integration",
        summary: "A mobile reservation prototype streamlining university sports facility bookings with real-time slot availability and instant confirmation.",
        highlights: [
            "Applied HCI design principles (constraints on double-booked slots, clear affordances, and step-by-step mapping).",
            "Designed clean booking flows and automated schedule reminders."
        ]
    },
    security: {
        title: "Cryptography & Linux Server Hardening Suite",
        role: "Cybersecurity Lab Practitioner",
        stack: "Python 3 • Kali Linux • OpenSSH • Apache TLS/HTTPS",
        summary: "A collection of classical cipher analysis scripts and hardened Linux network services built for security coursework.",
        highlights: [
            "Implemented Caesar (with automated brute-force solver), Substitution, and Columnar Transposition ciphers in Python 3.",
            "Configured chroot-jailed SFTP servers, UFW firewall rules, and self-signed TLS certificates on Linux."
        ]
    }
};

function openProjectModal(key) {
    const data = projectDetails[key];
    const modal = document.getElementById("project-modal");
    if (!data || !modal) return;

    document.getElementById("modal-title").textContent = data.title;
    document.getElementById("modal-role").textContent = data.role;
    document.getElementById("modal-stack").textContent = data.stack;
    document.getElementById("modal-summary").textContent = data.summary;

    const list = document.getElementById("modal-highlights");
    list.innerHTML = data.highlights.map((item) => `<li style="margin-bottom:0.8rem;">${item}</li>`).join("");
    modal.classList.add("open");
}

function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    if (modal) modal.classList.remove("open");
}

// Skills Category Switcher (skills.html)
const skillTabs = document.querySelectorAll(".filter-btn[data-skill-tab]");
const skillPanels = document.querySelectorAll(".skill-panel");

skillTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        skillTabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const target = tab.getAttribute("data-skill-tab");

        skillPanels.forEach((panel) => {
            panel.style.display = (target === "all" || panel.id === target) ? "grid" : "none";
        });
    });
});

// Copy Text Utility & Contact Form Submission (contact.html)
function copyText(text, label) {
    navigator.clipboard.writeText(text).then(() => {
        showToast(`${label} copied to clipboard!`);
    });
}

const contactForm = document.getElementById("contact-form");
if (contactForm) {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const subjectInput = document.getElementById("subject");
    const messageInput = document.getElementById("message");

    const confirmModal = document.getElementById("confirm-modal");
    const closeConfirmBtn = document.getElementById("close-confirm-modal");
    const editDetailsBtn = document.getElementById("edit-details-btn");
    const confirmSendBtn = document.getElementById("confirm-send-btn");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    function setFieldState(input, errorId, errorMsg) {
        const errorEl = document.getElementById(errorId);
        if (errorMsg) {
            input.classList.add("invalid");
            input.classList.remove("valid");
            if (errorEl) errorEl.textContent = errorMsg;
            return false;
        } else {
            input.classList.remove("invalid");
            input.classList.add("valid");
            if (errorEl) errorEl.textContent = "";
            return true;
        }
    }

    function validateName() {
        const val = nameInput.value.trim();
        if (!val) return setFieldState(nameInput, "error-name", "Please enter your full name.");
        if (val.length < 2) return setFieldState(nameInput, "error-name", "Name must be at least 2 characters.");
        return setFieldState(nameInput, "error-name", "");
    }

    function validateEmail() {
        const val = emailInput.value.trim();
        if (!val) return setFieldState(emailInput, "error-email", "Please enter your email address.");
        if (!emailRegex.test(val)) {
            return setFieldState(emailInput, "error-email", "Enter a valid email format (e.g., name@domain.com).");
        }
        return setFieldState(emailInput, "error-email", "");
    }

    function validateSubject() {
        const val = subjectInput.value.trim();
        if (!val) return setFieldState(subjectInput, "error-subject", "Please enter a subject.");
        return setFieldState(subjectInput, "error-subject", "");
    }

    function validateMessage() {
        const val = messageInput.value.trim();
        if (!val) return setFieldState(messageInput, "error-message", "Please write your message before sending.");
        if (val.length < 10) return setFieldState(messageInput, "error-message", "Message should be at least 10 characters.");
        return setFieldState(messageInput, "error-message", "");
    }

    // Live validation feedback as user types or leaves fields
    nameInput.addEventListener("blur", validateName);
    emailInput.addEventListener("blur", validateEmail);
    subjectInput.addEventListener("blur", validateSubject);
    messageInput.addEventListener("blur", validateMessage);

    nameInput.addEventListener("input", () => { if (nameInput.classList.contains("invalid")) validateName(); });
    emailInput.addEventListener("input", () => { if (emailInput.classList.contains("invalid")) validateEmail(); });
    subjectInput.addEventListener("input", () => { if (subjectInput.classList.contains("invalid")) validateSubject(); });
    messageInput.addEventListener("input", () => { if (messageInput.classList.contains("invalid")) validateMessage(); });

    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isSubjectValid = validateSubject();
        const isMessageValid = validateMessage();

        if (!isNameValid || !isEmailValid || !isSubjectValid || !isMessageValid) {
            showToast("Please fix the highlighted fields before continuing.");
            return;
        }

        // Populate and open the confirmation summary modal
        document.getElementById("preview-name").textContent = nameInput.value.trim();
        document.getElementById("preview-email").textContent = emailInput.value.trim();
        document.getElementById("preview-subject").textContent = subjectInput.value.trim();
        document.getElementById("preview-message").textContent = messageInput.value.trim();

        confirmModal.classList.add("open");
    });

    function closeConfirmModal() {
        confirmModal.classList.remove("open");
    }

    closeConfirmBtn.addEventListener("click", closeConfirmModal);
    editDetailsBtn.addEventListener("click", closeConfirmModal);

    // Submit via FormSubmit AJAX (stays on page, closes modal, resets form, shows toast)
    confirmSendBtn.addEventListener("click", async () => {
        confirmSendBtn.disabled = true;
        confirmSendBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

        const payload = {
            name: nameInput.value.trim(),
            email: emailInput.value.trim(),
            subject: subjectInput.value.trim(),
            message: messageInput.value.trim(),
            _subject: "New Portfolio Message",
            _captcha: "false"
        };

        try {
            const response = await fetch("https://formsubmit.co/ajax/ridzythedev@gmail.com", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error("Submission failed");
            }

            closeConfirmModal();
            contactForm.reset();
            [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
                input.classList.remove("valid", "invalid");
            });
            showToast("Message sent! Thank you for reaching out.");
        } catch (error) {
            showToast("Could not send message. Please try again.");
        } finally {
            confirmSendBtn.disabled = false;
            confirmSendBtn.innerHTML = '<i class="fas fa-check"></i> Confirm &amp; Send';
        }
    });
}

// Independent 4.5s Auto-Sliding Photo Carousels with Manual Controls
document.querySelectorAll(".auto-slider").forEach((slider, sliderIndex) => {
    const track = slider.querySelector(".slider-track");
    const slides = track ? track.querySelectorAll("img") : [];
    if (!track || slides.length <= 1) return;

    let current = 0;

    // Prev / Next Manual Arrows
    const prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "slider-arrow slider-prev";
    prevBtn.setAttribute("aria-label", "Previous photo");
    prevBtn.innerHTML = "&#8249;";
    prevBtn.addEventListener("click", () => goToSlide(current - 1));

    const nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "slider-arrow slider-next";
    nextBtn.setAttribute("aria-label", "Next photo");
    nextBtn.innerHTML = "&#8250;";
    nextBtn.addEventListener("click", () => goToSlide(current + 1));

    // Bottom Indicator Dots
    const dotsWrap = document.createElement("div");
    dotsWrap.className = "slider-dots";

    const dots = Array.from(slides).map((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = i === 0 ? "slider-dot active" : "slider-dot";
        dot.setAttribute("aria-label", `Show slide ${i + 1}`);
        dot.addEventListener("click", () => goToSlide(i));
        dotsWrap.appendChild(dot);
        return dot;
    });

    slider.appendChild(prevBtn);
    slider.appendChild(nextBtn);
    slider.appendChild(dotsWrap);

    function goToSlide(index) {
        current = (index + slides.length) % slides.length;
        track.style.transform = `translateX(-${current * 100}%)`;
        dots.forEach((d, idx) => d.classList.toggle("active", idx === current));
    }

    // 4.5 seconds per image (staggered per card, pauses on hover)
    const intervalMs = 4500;
    let timer = setInterval(() => goToSlide(current + 1), intervalMs + sliderIndex * 350);

    slider.addEventListener("mouseenter", () => clearInterval(timer));
    slider.addEventListener("mouseleave", () => {
        clearInterval(timer);
        timer = setInterval(() => goToSlide(current + 1), intervalMs);
    });
});

// Generate & Print Clean 1-Page Recruiter Summary Sheet
function printPortfolioSummary() {
    const printWin = window.open("", "_blank", "width=850,height=1000");
    if (!printWin) {
        showToast("Please allow pop-ups to open the printable summary.");
        return;
    }

    printWin.document.write(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <title>Ahmad Ridzuan — Portfolio Summary</title>
            <style>
                body { font-family: 'Segoe UI', Arial, sans-serif; color: #18181b; margin: 32px 40px; line-height: 1.45; }
                header { border-bottom: 2px solid #b7764b; padding-bottom: 12px; margin-bottom: 14px; }
                h1 { font-size: 23px; margin: 0 0 4px; }
                .sub { color: #b7764b; font-weight: 600; font-size: 13.5px; }
                .meta { font-size: 12px; color: #52525b; margin-top: 5px; }
                h2 { font-size: 12.5px; text-transform: uppercase; letter-spacing: 0.8px; color: #b7764b; border-bottom: 1px solid #e4e4e7; padding-bottom: 3px; margin: 14px 0 8px; }
                .item { margin-bottom: 7px; font-size: 12.5px; }
                .item strong { color: #09090b; }
                ul { margin: 4px 0 0 18px; padding: 0; font-size: 12.5px; }
                li { margin-bottom: 4px; }
                @media print { body { margin: 16px 24px; } }
            </style>
        </head>
        <body>
            <header>
                <h1>Ahmad Ridzuan Ahmad Faizol</h1>
                <div class="sub">Bachelor of Computer Science (Software Development) • FTMK, UTeM</div>
                <div class="meta">Email: ridzythedev@gmail.com • LinkedIn: linkedin.com/in/ahmad-ridzuan-157077333 • GitHub: github.com/ridzthecodegeek</div>
            </header>

            <h2>Education &amp; Academic Distinctions</h2>
            <div class="item"><strong>Universiti Teknikal Malaysia Melaka (UTeM)</strong> (2024 – Present) — B.Sc. in Computer Science (Software Development), FTMK. Recipient of the <strong>FTMK Dean's Award (Semester: 1 and 2)</strong>.</div>
            <div class="item"><strong>Kolej Matrikulasi Melaka (KMM)</strong> (2023 – 2024) — Science &amp; Computing Stream. <strong>Gold Award</strong> at IICE 2023 (Solar Cooker Innovation).</div>
            <div class="item"><strong>SMK Putra Perdana</strong> — <strong>SPM 9As</strong> • Ketua Pengawas (Head Prefect) • Ikon Digital SMKPP.</div>

            <h2>Software Projects</h2>
            <ul>
                <li><strong>SkillBridge AI Platform (Workshop II):</strong> Full-stack student micro-internship &amp; career milestone system built with Next.js 16, TypeScript, Tailwind CSS, and Supabase PostgreSQL (RLS).</li>
                <li><strong>Campus Court Booking App:</strong> HCI-driven mobile reservation prototype designed in Kotlin and Figma with real-time slot conflict prevention.</li>
            </ul>

            <h2>Competitions &amp; Hackathons</h2>
            <ul>
                <li><strong>AI Data Olympiad 2024 (Champion — RM 300):</strong> 1st Place winner at RECAP, FTMK UTeM.</li>
                <li><strong>MDIT x DOSM Datathon 2025:</strong> Interactive Power BI dashboard analyzing Malaysian graduate employability &amp; labour market trends (2010–2025) under SDG 8.</li>
                <li><strong>Hackathon Battle of Coders &amp; DevLeague 2026:</strong> Rapid software prototyping and product pitching in 48-hour and industry-sponsored tech challenges.</li>
            </ul>

            <h2>Technical Skills &amp; Leadership</h2>
            <div class="item"><strong>Languages &amp; Databases:</strong> C++, Java, Python 3, TypeScript, JavaScript, Oracle SQL, PostgreSQL, Supabase</div>
            <div class="item"><strong>Web, Mobile &amp; Tools:</strong> Next.js, React, Tailwind CSS, Kotlin, Android Studio, Figma (UI/UX &amp; HCI), Linux, Power BI, Git/GitHub</div>
            <div class="item"><strong>Leadership:</strong> Setiausaha (Club Secretary), Persatuan Seni Silat Gayung Fatani (PSGFM) UTeM (2025/2026)</div>
        </body>
        </html>
    `);
    printWin.document.close();
    printWin.focus();
    setTimeout(() => printWin.print(), 250);
}