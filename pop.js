/**
 * CyberShield - Modern Interactive Popup Script
 * Enhanced network security monitoring interface
 * With 3 Demo Mode buttons for different security levels!
 * Tutorial & Threat Guide educational features!
 */

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    // Initialize UI with animations
    initializeUI();
    
    // Load initial data
    loadSecurityData();
    
    // Set up real-time updates
    setupRealTimeUpdates();
    
    // Set up message listeners
    setupMessageListeners();
    
    // Initialize Activity Log (WEEK 2)
    initializeActivityLog();
    addSampleLogs(); // Add demo logs
});

// Tutorial State
let tutorialState = {
    currentLesson: 0,
    completedLessons: new Set(),
    totalLessons: 10
};

// Tutorial Content Data
const tutorialLessons = [
    {
        id: 0,
        title: "What is Cybersecurity?",
        icon: "🔐",
        content: `
            <p class="lesson-text">Cybersecurity is the practice of protecting systems, networks, and programs from digital attacks. These cyberattacks are usually aimed at accessing, changing, or destroying sensitive information; extorting money from users; or interrupting normal business processes.</p>
            
            <div class="lesson-tip">
                <p class="lesson-tip-title">💡 Why it matters</p>
                <p class="lesson-tip-text">With the increasing number of devices and Internet of Things (IoT) devices, cybersecurity has become essential for everyone, not just large corporations.</p>
            </div>
            
            <p class="lesson-text">CyberShield helps protect you by monitoring network traffic, blocking malicious websites, and alerting you to potential threats in real-time.</p>
        `,
        quiz: {
            question: "What is the main goal of cybersecurity?",
            options: [
                "To make computers faster",
                "To protect systems from digital attacks",
                "To create new software",
                "To sell antivirus programs"
            ],
            correct: 1
        }
    },
    {
        id: 1,
        title: "Understanding Phishing",
        icon: "🎣",
        content: `
            <p class="lesson-text">Phishing is a type of social engineering attack where attackers disguise themselves as trustworthy entities to trick victims into revealing sensitive information like passwords, credit card numbers, or personal data.</p>
            
            <div class="lesson-tip">
                <p class="lesson-tip-title">⚠️ Common signs of phishing</p>
                <p class="lesson-tip-text">Urgent language, suspicious sender addresses, grammatical errors, and requests for sensitive information.</p>
            </div>
            
            <p class="lesson-text">CyberShield's URL scanner can help identify known phishing sites before you visit them, keeping you safe from these deceptive attacks.</p>
        `,
        quiz: {
            question: "Which of these is a sign of a phishing email?",
            options: [
                "The email is from your bank",
                "The email asks you to click a link and enter your password",
                "The email is properly formatted",
                "The email is from a known contact"
            ],
            correct: 1
        }
    },
    {
        id: 2,
        title: "Malware Basics",
        icon: "🦠",
        content: `
            <p class="lesson-text">Malware is short for "malicious software" - a broad term that encompasses viruses, worms, trojans, ransomware, spyware, and other harmful programs designed to damage or gain unauthorized access to your system.</p>
            
            <div class="lesson-tip">
                <p class="lesson-tip-title">💡 How malware spreads</p>
                <p class="lesson-tip-text">Malware can enter your system through infected email attachments, malicious downloads, compromised websites, and infected USB drives.</p>
            </div>
            
            <p class="lesson-text">CyberShield monitors network traffic to detect and block communications with known malware command-and-control servers, preventing infections before they happen.</p>
        `,
        quiz: {
            question: "What does 'malware' stand for?",
            options: [
                "Malicious Software",
                "Male Warfare",
                "Manual Service",
                "Mail Backup"
            ],
            correct: 0
        }
    },
    {
        id: 3,
        title: "Password Security",
        icon: "🔑",
        content: `
            <p class="lesson-text">Strong passwords are your first line of defense against unauthorized access. A weak password can be cracked in seconds, giving attackers access to your accounts and personal information.</p>
            
            <div class="lesson-tip">
                <p class="lesson-tip-title">✅ Password best practices</p>
                <p class="lesson-tip-text">Use at least 12 characters, mix uppercase/lowercase, numbers, and symbols. Never reuse passwords across different sites.</p>
            </div>
            
            <p class="lesson-text">Consider using a password manager to generate and store unique, complex passwords for each of your accounts.</p>
        `,
        quiz: {
            question: "Which password is the strongest?",
            options: [
                "password123",
                "MyDog'sName2024",
                "Tr0ub4dor&3",
                "correcthorsebatterystaple"
            ],
            correct: 3
        }
    },
    {
        id: 4,
        title: "Safe Browsing Habits",
        icon: "🌐",
        content: `
            <p class="lesson-text">Safe browsing habits are essential for protecting yourself online. The internet is full of threats, but by following these practices, you can significantly reduce your risk.</p>
            
            <div class="lesson-tip">
                <p class="lesson-tip-title">🛡️ Stay safe online</p>
                <p class="lesson-tip-text">Always check website URLs, keep your browser updated, use HTTPS connections, and be cautious with downloads.</p>
            </div>
            
            <p class="lesson-text">CyberShield helps by warning you about dangerous websites, blocking malicious ads, and protecting your browsing activity from prying eyes.</p>
        `,
        quiz: {
            question: "What should you check before visiting a website?",
            options: [
                "The website's color scheme",
                "The URL and HTTPS certificate",
                "The website's font size",
                "The website's logo"
            ],
            correct: 1
        }
    },
    {
        id: 5,
        title: "Two-Factor Authentication",
        icon: "📱",
        content: `
            <p class="lesson-text">Two-Factor Authentication (2FA) adds an extra layer of security to your accounts by requiring two forms of verification: something you know (password) and something you have (phone or hardware key).</p>
            
            <div class="lesson-tip">
                <p class="lesson-tip-title">🔒 Why use 2FA?</p>
                <p class="lesson-tip-text">Even if someone steals your password, they can't access your account without the second factor. This blocks over 99% of automated attacks.</p>
            </div>
            
            <p class="lesson-text">Common 2FA methods include SMS codes, authenticator apps (Google Authenticator, Authy), hardware keys (YubiKey), and biometric verification.</p>
        `,
        quiz: {
            question: "What does 2FA stand for?",
            options: [
                "Two-Factor Authentication",
                "Two-Firewall Access",
                "Two-Function Account",
                "Two-Factor Archive"
            ],
            correct: 0
        }
    },
    {
        id: 6,
        title: "Social Engineering",
        icon: "🎭",
        content: `
            <p class="lesson-text">Social engineering is a manipulation technique that exploits human psychology to trick people into making security mistakes or giving away sensitive information.</p>
            
            <div class="lesson-tip">
                <p class="lesson-tip-title">⚠️ Common tactics</p>
                <p class="lesson-tip-text">Attackers use urgency, authority, fear, curiosity, and helpfulness to manipulate victims. Always verify requests through official channels.</p>
            </div>
            
            <p class="lesson-text">Common social engineering attacks include pretexting, baiting, quid pro quo, and tailgating. Being aware of these tactics is your best defense.</p>
        `,
        quiz: {
            question: "Social engineering attacks target which weakness?",
            options: [
                "Computer software",
                "Network infrastructure",
                "Human psychology",
                "Firewall settings"
            ],
            correct: 2
        }
    },
    {
        id: 7,
        title: "Public WiFi Security",
        icon: "📶",
        content: `
            <p class="lesson-text">Public WiFi networks in cafes, airports, and hotels are convenient but risky. Attackers can intercept your data, create fake hotspots, or conduct man-in-the-middle attacks.</p>
            
            <div class="lesson-tip">
                <p class="lesson-tip-title">🛡️ Stay safe on public WiFi</p>
                <p class="lesson-tip-text">Use a VPN, avoid accessing sensitive accounts, verify network names with staff, and turn off automatic WiFi connections.</p>
            </div>
            
            <p class="lesson-text">CyberShield's DNS filtering helps protect you even on unsecured networks by blocking known malicious domains and tracking requests.</p>
        `,
        quiz: {
            question: "What is the best way to protect yourself on public WiFi?",
            options: [
                "Use incognito mode",
                "Use a VPN",
                "Turn off your computer",
                "Use a longer password"
            ],
            correct: 1
        }
    },
    {
        id: 8,
        title: "Software Updates",
        icon: "🔄",
        content: `
            <p class="lesson-text">Software updates are crucial for security. They often contain patches for vulnerabilities that attackers actively exploit to gain access to systems.</p>
            
            <div class="lesson-tip">
                <p class="lesson-tip-title">⏰ Don't delay updates</p>
                <p class="lesson-tip-text">Enable automatic updates for your operating system, browser, and plugins. Many successful attacks exploit known vulnerabilities with available patches.</p>
            </div>
            
            <p class="lesson-text">Outdated software is one of the most common security weaknesses. Keep everything updated - operating system, browsers, plugins, and apps.</p>
        `,
        quiz: {
            question: "Why are software updates important for security?",
            options: [
                "To make the software faster",
                "To fix security vulnerabilities",
                "To change the color scheme",
                "To add more advertisements"
            ],
            correct: 1
        }
    },
    {
        id: 9,
        title: "Data Backup Basics",
        icon: "💾",
        content: `
            <p class="lesson-text">Regular backups are your safety net against data loss from ransomware, hardware failure, accidents, or theft. The 3-2-1 rule says: keep 3 copies of data, on 2 different media types, with 1 copy offsite.</p>
            
            <div class="lesson-tip">
                <p class="lesson-tip-title">✅ Backup best practices</p>
                <p class="lesson-tip-text">Automate backups, encrypt sensitive data, test your restore process regularly, and keep at least one copy offline or in cloud storage.</p>
            </div>
            
            <p class="lesson-text">Test your backups periodically to ensure they work. A backup that can't be restored is useless when you need it most.</p>
        `,
        quiz: {
            question: "What is the 3-2-1 backup rule?",
            options: [
                "Backup every 3 days",
                "3 copies, 2 media types, 1 offsite",
                "Backup at 3:21 PM",
                "Keep 3 files in 2 folders"
            ],
            correct: 1
        }
    }
];

// Threat Guide Content Data
const threatGuideData = {
    phishing: {
        title: "Phishing Attacks",
        icon: "🎣",
        description: "Phishing is a cybercrime in which attackers pose as legitimate institutions to lure individuals into providing sensitive data such as personally identifiable information, banking and credit card details, and passwords.",
        examples: [
            { icon: "📧", text: "Fake emails pretending to be from your bank asking you to verify account details" },
            { icon: "🔗", text: "Suspicious links that look real but lead to malicious websites" },
            { icon: "💬", text: "Urgent messages claiming your account will be closed unless you act now" },
            { icon: "📱", text: "SMS messages (smishing) with links to fake login pages" }
        ],
        prevention: [
            "Never click links in unsolicited emails",
            "Check the sender's email address carefully",
            "Look for grammatical errors and suspicious language",
            "Contact the company directly using official contact methods",
            "Enable two-factor authentication on important accounts"
        ]
    },
    malware: {
        title: "Malware Threats",
        icon: "🦠",
        description: "Malware is any software intentionally designed to cause damage to a computer, server, client, or computer network. Common types include viruses, worms, trojans, ransomware, and spyware.",
        examples: [
            { icon: "📎", text: "Infected email attachments that auto-install when opened" },
            { icon: "⬇️", text: "Pirated software or downloads from untrusted sources" },
            { icon: "🎬", text: "Malicious advertisements (malvertising) on legitimate websites" },
            { icon: "🔌", text: "Infected USB drives left in public places" }
        ],
        prevention: [
            "Keep your operating system and software updated",
            "Use reputable antivirus software and keep it updated",
            "Only download software from official sources",
            "Be cautious with email attachments from unknown senders",
            "Enable pop-up blockers in your browser"
        ]
    },
    ransomware: {
        title: "Ransomware",
        icon: "🔒",
        description: "Ransomware is a type of malware that threatens to publish the victim's data or perpetually block access to it unless a ransom is paid. It has become one of the most profitable forms of cybercrime.",
        examples: [
            { icon: "📁", text: "Files suddenly encrypted with .crypted or .lock extension" },
            { icon: "💰", text: "Ransom notes demanding payment in cryptocurrency" },
            { icon: "💻", text: "Inability to access any files or applications" },
            { icon: "⏰", text: "Countdown timers with increasing ransom demands" }
        ],
        prevention: [
            "Regularly backup your important data to offline sources",
            "Never enable macros in documents from unknown sources",
            "Keep your system and security software updated",
            "Use strong network segmentation",
            "Train employees to recognize phishing attempts"
        ]
    },
    password: {
        title: "Password Attacks",
        icon: "🔑",
        description: "Password attacks include various methods used by cybercriminals to obtain or crack passwords. Common techniques include brute force attacks, credential stuffing, and password spraying.",
        examples: [
            { icon: "🔓", text: "Automated tools trying thousands of password combinations" },
            { icon: "📊", text: "Using leaked passwords on other accounts (credential stuffing)" },
            { icon: "👀", text: "Keyloggers that record everything you type" },
            { icon: "🎣", text: "Fake login pages designed to steal credentials" }
        ],
        prevention: [
            "Use unique, complex passwords for each account",
            "Enable multi-factor authentication wherever possible",
            "Use a reputable password manager",
            "Never share passwords or write them down visibly",
            "Monitor for data breaches affecting your accounts"
        ]
    },
    network: {
        title: "Network Threats",
        icon: "🌐",
        description: "Network threats involve attacks on your internet connection or local network. These include man-in-the-middle attacks, DNS spoofing, and unauthorized network access.",
        examples: [
            { icon: "📡", text: "Public WiFi networks that intercept your data traffic" },
            { icon: "🎭", text: "Fake WiFi hotspots mimicking legitimate networks" },
            { icon: "🔀", text: "DNS hijacking that redirects you to malicious sites" },
            { icon: "👥", text: "Unsecured routers allowing unauthorized access" }
        ],
        prevention: [
            "Use a VPN when on public WiFi networks",
            "Ensure websites use HTTPS encryption",
            "Change default passwords on routers",
            "Keep router firmware updated",
            "Use CyberShield's DNS filtering for extra protection"
        ]
    }
};

/**
 * Initialize all UI components and event listeners
 */
function initializeUI() {
    // Add entrance animations
    const elements = document.querySelectorAll('.status-card, .stats-grid, .risk-card, .monitor-bar, .activity-card, .demo-section, .education-section, .footer');
    elements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s forwards`;
    });

    // Status toggle
    const toggleBtn = document.getElementById("toggleBtn");
    if (toggleBtn) {
        toggleBtn.addEventListener("click", toggleSecurityMonitoring);
    }

    // Analysis button
    const analyzeBtn = document.getElementById("analyzeBtn");
    if (analyzeBtn) {
        analyzeBtn.addEventListener("click", analyzeCurrentPage);
    }

    // Clear history button
    const clearBtn = document.getElementById("clearHistoryBtn");
    if (clearBtn) {
        clearBtn.addEventListener("click", clearSecurityHistory);
    }

    // Alert close button
    const closeAlertBtn = document.getElementById("closeAlertBtn");
    if (closeAlertBtn) {
        closeAlertBtn.addEventListener("click", closeAlert);
    }

    // DNS toggle button
    const dnsToggleBtn = document.getElementById("dnsToggleBtn");
    if (dnsToggleBtn) {
        dnsToggleBtn.addEventListener("click", toggleDNSFilter);
    }

    // DEMO MODE buttons - ONE BY ONE
    const demoSafeBtn = document.getElementById("demoSafe");
    const demoMediumBtn = document.getElementById("demoMedium");
    const demoHighBtn = document.getElementById("demoHigh");
    
    if (demoSafeBtn) {
        demoSafeBtn.addEventListener("click", () => runDemoScenario("safe"));
    }
    if (demoMediumBtn) {
        demoMediumBtn.addEventListener("click", () => runDemoScenario("medium"));
    }
    if (demoHighBtn) {
        demoHighBtn.addEventListener("click", () => runDemoScenario("high"));
    }

    // Educational section buttons
    const startTutorialBtn = document.getElementById("startTutorialBtn");
    const threatGuideBtn = document.getElementById("threatGuideBtn");
    
    if (startTutorialBtn) {
        startTutorialBtn.addEventListener("click", startTutorial);
    }
    if (threatGuideBtn) {
        threatGuideBtn.addEventListener("click", openThreatGuide);
    }

    // Tutorial modal controls
    const closeTutorialBtn = document.getElementById("closeTutorialBtn");
    const tutorialPrevBtn = document.getElementById("tutorialPrevBtn");
    const tutorialNextBtn = document.getElementById("tutorialNextBtn");
    
    if (closeTutorialBtn) {
        closeTutorialBtn.addEventListener("click", closeTutorial);
    }
    if (tutorialPrevBtn) {
        tutorialPrevBtn.addEventListener("click", () => navigateTutorial(-1));
    }
    if (tutorialNextBtn) {
        tutorialNextBtn.addEventListener("click", () => navigateTutorial(1));
    }

    // Threat guide modal controls
    const closeGuideBtn = document.getElementById("closeGuideBtn");
    
    if (closeGuideBtn) {
        closeGuideBtn.addEventListener("click", closeThreatGuide);
    }

    // Guide tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener("click", (e) => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            showGuideSection(e.target.dataset.tab);
        });
    });

    // Close modals on overlay click
    const tutorialModal = document.getElementById("tutorialModal");
    const threatGuideModal = document.getElementById("threatGuideModal");
    
    if (tutorialModal) {
        tutorialModal.addEventListener("click", (e) => {
            if (e.target === tutorialModal) closeTutorial();
        });
    }
    if (threatGuideModal) {
        threatGuideModal.addEventListener("click", (e) => {
            if (e.target === threatGuideModal) closeThreatGuide();
        });
    }

    // Load tutorial progress
    loadTutorialProgress();

    // Add hover effects to stat cards
    document.querySelectorAll('.stat-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-4px) scale(1.02)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    console.log("🎨 CyberShield UI initialized with 3 Demo Levels and Educational Features!");
}

/**
 * Load tutorial progress from storage
 */
function loadTutorialProgress() {
    try {
        const savedProgress = localStorage.getItem('cybershield_tutorial_progress');
        if (savedProgress) {
            const progress = JSON.parse(savedProgress);
            tutorialState.completedLessons = new Set(progress.completedLessons || []);
            tutorialState.currentLesson = progress.currentLesson || 0;
        }
        updateProgressDisplay();
    } catch (error) {
        console.error('Failed to load tutorial progress:', error);
    }
}

/**
 * Save tutorial progress to storage
 */
function saveTutorialProgress() {
    try {
        const progress = {
            completedLessons: Array.from(tutorialState.completedLessons),
            currentLesson: tutorialState.currentLesson
        };
        localStorage.setItem('cybershield_tutorial_progress', JSON.stringify(progress));
    } catch (error) {
        console.error('Failed to save tutorial progress:', error);
    }
}

/**
 * Update progress display
 */
function updateProgressDisplay() {
    const progressPercent = Math.round((tutorialState.completedLessons.size / tutorialState.totalLessons) * 100);
    
    const progressEl = document.getElementById("tutorialProgress");
    const progressBar = document.getElementById("tutorialProgressBar");
    
    if (progressEl) {
        progressEl.textContent = `${progressPercent}%`;
    }
    if (progressBar) {
        progressBar.style.width = `${progressPercent}%`;
    }
}

/**
 * Start the interactive tutorial
 */
function startTutorial() {
    const modal = document.getElementById("tutorialModal");
    if (!modal) return;
    
    modal.classList.add('show');
    renderTutorialLesson(tutorialState.currentLesson);
}

/**
 * Close the tutorial modal
 */
function closeTutorial() {
    const modal = document.getElementById("tutorialModal");
    if (modal) {
        modal.classList.remove('show');
    }
    saveTutorialProgress();
}

/**
 * Render a tutorial lesson
 */
function renderTutorialLesson(lessonIndex) {
    const lesson = tutorialLessons[lessonIndex];
    if (!lesson) return;
    
    // Update modal header
    const modalIcon = document.getElementById("tutorialModalIcon");
    const modalTitle = document.getElementById("tutorialModalTitle");
    const lessonNumEl = document.getElementById("tutorialLessonNum");
    
    if (modalIcon) modalIcon.textContent = lesson.icon;
    if (modalTitle) modalTitle.textContent = lesson.title;
    if (lessonNumEl) lessonNumEl.textContent = `Lesson ${lessonIndex + 1} of ${tutorialState.totalLessons}`;
    
    // Render lesson content
    const contentEl = document.getElementById("tutorialContent");
    if (!contentEl) return;
    
    let html = `
        <div class="tutorial-lesson active" data-lesson="${lessonIndex}">
            <div class="lesson-title">
                <span class="lesson-number">${lessonIndex + 1}</span>
                ${lesson.title}
            </div>
            ${lesson.content}
    `;
    
    // Add quiz if available
    if (lesson.quiz) {
        html += `
            <div class="lesson-quiz">
                <p class="quiz-question">${lesson.quiz.question}</p>
                <div class="quiz-options">
        `;
        
        lesson.quiz.options.forEach((option, optIndex) => {
            html += `<button class="quiz-option" data-index="${optIndex}">${option}</button>`;
        });
        
        html += `
                </div>
                <div class="quiz-result"></div>
            </div>
        `;
    }
    
    html += '</div>';
    contentEl.innerHTML = html;
    
    // Add quiz event listeners
    if (lesson.quiz) {
        contentEl.querySelectorAll('.quiz-option').forEach(option => {
            option.addEventListener("click", (e) => handleQuizAnswer(e, lesson.quiz, lessonIndex));
        });
    }
    
    // Update navigation buttons
    const prevBtn = document.getElementById("tutorialPrevBtn");
    const nextBtn = document.getElementById("tutorialNextBtn");
    
    if (prevBtn) prevBtn.disabled = lessonIndex === 0;
    if (nextBtn) {
        nextBtn.disabled = lessonIndex === tutorialState.totalLessons - 1;
        nextBtn.textContent = lessonIndex === tutorialState.totalLessons - 1 ? 'Complete!' : 'Next →';
    }
}

/**
 * Handle quiz answer selection
 */
function handleQuizAnswer(e, quiz, lessonIndex) {
    const selectedIndex = parseInt(e.target.dataset.index);
    const options = e.target.parentElement.querySelectorAll('.quiz-option');
    const resultDiv = e.target.parentElement.nextElementSibling;
    
    // Disable all options
    options.forEach(opt => {
        opt.disabled = true;
        opt.classList.remove('selected');
    });
    
    // Check answer
    if (selectedIndex === quiz.correct) {
        e.target.classList.add('correct');
        resultDiv.textContent = '✓ Correct! Great job!';
        resultDiv.className = 'quiz-result show correct';
        tutorialState.completedLessons.add(lessonIndex);
        updateProgressDisplay();
    } else {
        e.target.classList.add('incorrect');
        options[quiz.correct].classList.add('correct');
        resultDiv.textContent = '✗ Not quite. The correct answer is highlighted.';
        resultDiv.className = 'quiz-result show incorrect';
    }
}

/**
 * Navigate between tutorial lessons
 */
function navigateTutorial(direction) {
    const newIndex = tutorialState.currentLesson + direction;
    
    if (newIndex >= 0 && newIndex < tutorialState.totalLessons) {
        tutorialState.currentLesson = newIndex;
        renderTutorialLesson(newIndex);
        saveTutorialProgress();
    }
}

/**
 * Open the threat guide
 */
function openThreatGuide() {
    const modal = document.getElementById("threatGuideModal");
    if (!modal) return;
    
    modal.classList.add('show');
    showGuideSection('phishing');
}

/**
 * Close the threat guide modal
 */
function closeThreatGuide() {
    const modal = document.getElementById("threatGuideModal");
    if (modal) {
        modal.classList.remove('show');
    }
}

/**
 * Show a specific guide section
 */
function showGuideSection(section) {
    const sectionData = threatGuideData[section];
    if (!sectionData) return;
    
    const contentEl = document.getElementById("threatGuideContent");
    if (!contentEl) return;
    
    let html = `
        <div class="guide-section active" data-section="${section}">
            <div class="guide-header">
                <div class="guide-icon ${section}">${sectionData.icon}</div>
                <div>
                    <div class="guide-title">${sectionData.title}</div>
                </div>
            </div>
            
            <p class="guide-description">${sectionData.description}</p>
            
            <div class="guide-examples">
                <p class="guide-examples-title">Common Examples:</p>
    `;
    
    sectionData.examples.forEach(example => {
        html += `
            <div class="example-item">
                <span class="example-icon">${example.icon}</span>
                <span class="example-text">${example.text}</span>
            </div>
        `;
    });
    
    html += `
            </div>
            
            <div class="guide-prevention">
                <p class="prevention-title">🛡️ How to Protect Yourself</p>
                <ul class="prevention-list">
    `;
    
    sectionData.prevention.forEach(tip => {
        html += `<li>${tip}</li>`;
    });
    
    html += `
                </ul>
            </div>
        </div>
    `;
    
    contentEl.innerHTML = html;
}

/**
 * Load security data from background script
 */
async function loadSecurityData() {
    try {
        const response = await chrome.runtime.sendMessage({ type: 'get-security-stats' });
        updateUIWithSecurityData(response);
    } catch (error) {
        console.error('Failed to load security data:', error);
        showAlert('Failed to load security data', 'error');
    }
}

/**
 * Update UI with security data
 */
function updateUIWithSecurityData(data) {
    if (!data) return;
    
    // Update status
    updateStatusBar(data.overall);
    
    // Update stats
    updateNetworkMetrics(data.traffic);
    
    // Update network monitor
    updateNetworkMonitor(data.combined);
    
    // Update activity list
    updateActivityList(data);
}

/**
 * Update status bar
 */
function updateStatusBar(overall) {
    const statusIndicator = document.getElementById("securityStatus");
    const statusText = document.getElementById("statusText");
    const toggleBtn = document.getElementById("toggleBtn");
    
    if (overall && overall.isActive) {
        if (statusIndicator) {
            statusIndicator.className = "status-indicator active";
        }
        if (statusText) {
            statusText.textContent = "Protection Active";
        }
        if (toggleBtn) {
            toggleBtn.textContent = "ON";
            toggleBtn.style.background = "var(--gradient-4)";
        }
    } else {
        if (statusIndicator) {
            statusIndicator.className = "status-indicator inactive";
        }
        if (statusText) {
            statusText.textContent = "Protection Disabled";
        }
        if (toggleBtn) {
            toggleBtn.textContent = "OFF";
            toggleBtn.style.background = "var(--gradient-2)";
        }
    }
}

/**
 * Update network metrics
 */
function updateNetworkMetrics(traffic) {
    const totalRequests = document.getElementById("totalRequests");
    const blockedRequests = document.getElementById("blockedRequests");
    const threatsDetected = document.getElementById("threatsDetected");
    
    if (totalRequests) animateNumber(totalRequests, traffic.totalRequests || 0);
    if (blockedRequests) animateNumber(blockedRequests, traffic.blockedRequests || 0);
    if (threatsDetected) animateNumber(threatsDetected, traffic.suspiciousRequests || 0);
}

/**
 * Animate number change
 */
function animateNumber(element, targetValue) {
    if (!element) return;
    const currentValue = parseInt(element.textContent) || 0;
    const diff = targetValue - currentValue;
    const steps = 20;
    const stepValue = diff / steps;
    let step = 0;
    
    const interval = setInterval(() => {
        step++;
        const newValue = Math.round(currentValue + (stepValue * step));
        element.textContent = formatNumber(newValue);
        
        if (step >= steps) {
            clearInterval(interval);
            element.textContent = formatNumber(targetValue);
        }
    }, 30);
}

/**
 * Format large numbers
 */
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

/**
 * Update network monitor
 */
function updateNetworkMonitor(combined) {
    const requestsPerMin = document.getElementById("requestsPerMin");
    const threatsPerMin = document.getElementById("threatsPerMin");
    const filterEfficiency = document.getElementById("filterEfficiency");
    const monitorDot = document.getElementById("monitorDot");
    const monitorStatus = document.getElementById("monitorStatus");
    
    // Calculate values
    const reqPerMin = Math.floor((combined.totalRequests || 0) / 5);
    const thrtPerMin = Math.floor((combined.threatsDetected || 0) / 5);
    const efficiency = combined.totalRequests > 0 
        ? Math.round(((combined.totalRequests - combined.blockedRequests) / combined.totalRequests) * 100)
        : 100;
    
    if (requestsPerMin) animateNumber(requestsPerMin, reqPerMin);
    if (threatsPerMin) animateNumber(threatsPerMin, thrtPerMin);
    if (filterEfficiency) filterEfficiency.textContent = `${efficiency}%`;
    
    // Update monitor status
    if (combined.activeFilters && combined.activeFilters.length > 0) {
        if (monitorDot) monitorDot.className = "monitor-dot";
        if (monitorStatus) monitorStatus.textContent = "Monitoring";
    } else {
        if (monitorDot) monitorDot.className = "monitor-dot inactive";
        if (monitorStatus) monitorStatus.textContent = "Inactive";
    }
}

/**
 * Update activity list
 */
function updateActivityList(data) {
    const activityList = document.getElementById("activityList");
    if (!activityList) return;
    
    const recentActivity = [];
    
    // Add sample activity items
    recentActivity.push({
        icon: "🛡️",
        text: "Real-time protection active",
        time: "Active"
    });
    
    // Add recent threats if available
    if (data.traffic && data.traffic.suspiciousRequests > 0) {
        recentActivity.push({
            icon: "⚠️",
            text: `${data.traffic.suspiciousRequests} suspicious requests blocked`,
            time: "Today"
        });
    }
    
    // Clear and repopulate
    activityList.innerHTML = "";
    
    if (recentActivity.length === 0) {
        activityList.innerHTML = `
            <div class="activity-item">
                <span class="activity-icon">✨</span>
                <div class="activity-content">
                    <p class="activity-text">No recent security events</p>
                    <p class="activity-time">All clear!</p>
                </div>
            </div>
        `;
    } else {
        recentActivity.slice(0, 5).forEach((activity, index) => {
            const item = document.createElement("div");
            item.className = "activity-item";
            item.style.animationDelay = `${index * 0.1}s`;
            item.innerHTML = `
                <span class="activity-icon">${activity.icon}</span>
                <div class="activity-content">
                    <p class="activity-text">${activity.text}</p>
                    <p class="activity-time">${activity.time}</p>
                </div>
            `;
            activityList.appendChild(item);
        });
    }
}

/**
 * Analyze current page
 */
async function analyzeCurrentPage() {
    const analyzeBtn = document.getElementById("analyzeBtn");
    if (!analyzeBtn) return;
    
    const originalContent = analyzeBtn.innerHTML;
    
    // Show loading state
    analyzeBtn.innerHTML = '<span>⏳</span><span>Analyzing...</span>';
    analyzeBtn.classList.add('loading');
    
    // Add pulse animation to risk circle
    const riskCircle = document.getElementById("riskCircle");
    if (riskCircle) {
        riskCircle.style.animation = 'pulse 1s ease-in-out infinite';
    }
    
    try {
        const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
        const url = tabs[0].url;
        
        if (!url) {
            throw new Error("No active tab found");
        }
        
        const response = await chrome.runtime.sendMessage({ 
            type: 'scan-url', 
            url: url 
        });
        
        updateCurrentPageAnalysis(response);
        
    } catch (error) {
        console.error('Analysis failed:', error);
        showAlert('Failed to analyze current page', 'error');
    } finally {
        // Restore button
        analyzeBtn.innerHTML = originalContent;
        analyzeBtn.classList.remove('loading');
        if (riskCircle) {
            riskCircle.style.animation = '';
        }
    }
}

/**
 * Update current page analysis display
 */
function updateCurrentPageAnalysis(scanResult) {
    const riskCircle = document.getElementById("riskCircle");
    const riskScoreEl = document.getElementById("currentRiskScore");
    const statusEl = document.getElementById("currentStatus");
    const detailsEl = document.getElementById("currentDetails");
    
    if (!riskCircle || !riskScoreEl || !statusEl || !detailsEl) return;
    
    const riskScore = scanResult.riskScore || 0;
    
    // Update risk circle
    riskCircle.className = 'risk-circle';
    if (riskScore >= 70) {
        riskCircle.classList.add('high');
    } else if (riskScore >= 40) {
        riskCircle.classList.add('medium');
    } else {
        riskCircle.classList.add('safe');
    }
    
    // Animate percentage
    let currentPercent = 0;
    const interval = setInterval(() => {
        currentPercent += 5;
        if (currentPercent > riskScore) currentPercent = riskScore;
        riskScoreEl.textContent = `${currentPercent}%`;
        riskCircle.style.setProperty('--progress', `${currentPercent}%`);
        
        if (currentPercent >= riskScore) {
            clearInterval(interval);
        }
    }, 30);
    
    // Update status
    let statusText = "";
    let statusClass = "";
    let detailsText = "";
    
    if (riskScore >= 70) {
        statusText = "HIGH RISK";
        statusClass = "high";
        detailsText = "⚠️ Avoid this website! Threats detected.";
    } else if (riskScore >= 40) {
        statusText = "CAUTION";
        statusClass = "medium";
        detailsText = "⚡ Some concerns found. Proceed with care.";
    } else {
        statusText = "SAFE";
        statusClass = "safe";
        detailsText = "✅ No immediate threats detected.";
    }
    
    statusEl.textContent = statusText;
    statusEl.className = `risk-status ${statusClass}`;
    detailsEl.textContent = detailsText;
    
    // Add bounce animation
    riskCircle.classList.add('bounce');
    setTimeout(() => {
        riskCircle.classList.remove('bounce');
    }, 600);
}

/**
 * Toggle security monitoring
 */
async function toggleSecurityMonitoring() {
    const toggleBtn = document.getElementById("toggleBtn");
    const isCurrentlyActive = toggleBtn && toggleBtn.textContent === "ON";
    
    try {
        const response = await chrome.runtime.sendMessage({ 
            type: 'toggle-security', 
            enabled: !isCurrentlyActive 
        });
        
        if (response.success) {
            const status = response.enabled ? 'enabled' : 'disabled';
            showAlert(`🛡️ Security monitoring ${status}`, 'success');
        }
    } catch (error) {
        console.error('Failed to toggle security:', error);
        showAlert('Failed to toggle security monitoring', 'error');
    }
}

/**
 * Toggle DNS filter
 */
function toggleDNSFilter() {
    const dnsToggleBtn = document.getElementById("dnsToggleBtn");
    if (!dnsToggleBtn) return;
    
    if (dnsToggleBtn.style.background === 'var(--gradient-4)') {
        dnsToggleBtn.style.background = '';
        dnsToggleBtn.style.borderColor = '';
        showAlert('DNS filtering disabled', 'info');
    } else {
        dnsToggleBtn.style.background = 'var(--gradient-4)';
        dnsToggleBtn.style.borderColor = 'var(--success)';
        showAlert('DNS filtering enabled', 'success');
    }
}

/**
 * Clear security history
 */
async function clearSecurityHistory() {
    if (!confirm('Clear all security history?')) return;
    
    try {
        await chrome.runtime.sendMessage({ type: 'clear-history' });
        showAlert('✅ Security history cleared', 'success');
        loadSecurityData();
    } catch (error) {
        console.error('Failed to clear history:', error);
        showAlert('Failed to clear security history', 'error');
    }
}

/**
 * DEMO MODE - Run specific scenario based on button click
 */
function runDemoScenario(level) {
    const scenarios = {
        safe: {
            score: 5,
            status: "SAFE",
            statusClass: "safe",
            details: "✅ No threats detected - Website is legitimate and safe to browse.",
            requests: 12450,
            blocked: 25,
            threats: 2,
            reqMin: 45,
            thrMin: 0,
            efficiency: 99,
            activities: [
                { icon: "✅", text: "github.com - Verified Safe", time: "Just now" },
                { icon: "🌐", text: "google.com - Clean connection", time: "2s ago" },
                { icon: "🔒", text: "HTTPS secure connection", time: "5s ago" }
            ],
            alert: "✅ All clear! No security threats detected."
        },
        medium: {
            score: 55,
            status: "CAUTION",
            statusClass: "medium",
            details: "⚠️ Some suspicious elements found. This site may have ads or trackers.",
            requests: 12500,
            blocked: 45,
            threats: 18,
            reqMin: 50,
            thrMin: 2,
            efficiency: 96,
            activities: [
                { icon: "⚠️", text: "Ads detected on page", time: "Just now" },
                { icon: "🍪", text: "3rd-party cookies found", time: "3s ago" },
                { icon: "📊", text: "Analytics script detected", time: "6s ago" }
            ],
            alert: "⚠️ Caution! Some tracking elements detected."
        },
        high: {
            score: 85,
            status: "HIGH RISK",
            statusClass: "high",
            details: "🚨 DANGER! Known malicious site detected. Contains malware or phishing attempts!",
            requests: 12600,
            blocked: 120,
            threats: 65,
            reqMin: 55,
            thrMin: 8,
            efficiency: 90,
            activities: [
                { icon: "🚨", text: "MALWARE DETECTED!", time: "Just now" },
                { icon: "🎣", text: "Phishing attempt blocked", time: "2s ago" },
                { icon: "☠️", text: "Suspicious download blocked", time: "5s ago" }
            ],
            alert: "🚨 DANGER! Malicious site blocked!"
        }
    };
    
    const scenario = scenarios[level];
    if (!scenario) return;
    
    // Show alert
    showAlert(scenario.alert, level === 'high' ? 'error' : level === 'medium' ? 'warning' : 'success');
    
    // Update risk circle
    const riskCircle = document.getElementById("riskCircle");
    const riskScoreEl = document.getElementById("currentRiskScore");
    const statusEl = document.getElementById("currentStatus");
    const detailsEl = document.getElementById("currentDetails");
    
    if (riskCircle) {
        riskCircle.className = `risk-circle ${scenario.statusClass}`;
        
        // Animate percentage
        let currentPercent = 0;
        const interval = setInterval(() => {
            currentPercent += 5;
            if (currentPercent > scenario.score) currentPercent = scenario.score;
            riskScoreEl.textContent = `${currentPercent}%`;
            riskCircle.style.setProperty('--progress', `${currentPercent}%`);
            
            if (currentPercent >= scenario.score) {
                clearInterval(interval);
            }
        }, 30);
    }
    
    if (statusEl) {
        statusEl.textContent = scenario.status;
        statusEl.className = `risk-status ${scenario.statusClass}`;
    }
    
    if (detailsEl) {
        detailsEl.textContent = scenario.details;
    }
    
    // Update stats
    const totalRequests = document.getElementById("totalRequests");
    const blockedRequests = document.getElementById("blockedRequests");
    const threatsDetected = document.getElementById("threatsDetected");
    const requestsPerMin = document.getElementById("requestsPerMin");
    const threatsPerMin = document.getElementById("threatsPerMin");
    const filterEfficiency = document.getElementById("filterEfficiency");
    
    if (totalRequests) animateNumber(totalRequests, scenario.requests);
    if (blockedRequests) animateNumber(blockedRequests, scenario.blocked);
    if (threatsDetected) animateNumber(threatsDetected, scenario.threats);
    if (requestsPerMin) animateNumber(requestsPerMin, scenario.reqMin);
    if (threatsPerMin) animateNumber(threatsPerMin, scenario.thrMin);
    if (filterEfficiency) filterEfficiency.textContent = `${scenario.efficiency}%`;
    
    // Update activity list
    const activityList = document.getElementById("activityList");
    if (activityList) {
        activityList.innerHTML = "";
        
        scenario.activities.forEach((activity, i) => {
            const item = document.createElement("div");
            item.className = "activity-item";
            item.style.animationDelay = `${i * 0.1}s`;
            item.innerHTML = `
                <span class="activity-icon">${activity.icon}</span>
                <div class="activity-content">
                    <p class="activity-text">${activity.text}</p>
                    <p class="activity-time">${activity.time}</p>
                </div>
            `;
            activityList.appendChild(item);
        });
    }
    
    // Add bounce animation to risk circle
    if (riskCircle) {
        riskCircle.classList.add('bounce');
        setTimeout(() => {
            riskCircle.classList.remove('bounce');
        }, 600);
    }
}

/**
 * Show alert popup
 */
function showAlert(message, type = 'info') {
    const alertPopup = document.getElementById("alertPopup");
    const alertText = document.getElementById("alertText");
    
    if (!alertPopup || !alertText) return;
    
    // Set alert colors based on type
    let alertColor = "var(--primary)";
    let alertBg = "rgba(99, 102, 241, 0.15)";
    let alertBorder = "var(--primary)";
    
    switch (type) {
        case 'error':
            alertColor = "var(--danger)";
            alertBg = "rgba(239, 68, 68, 0.15)";
            alertBorder = "var(--danger)";
            break;
        case 'success':
            alertColor = "var(--success)";
            alertBg = "rgba(16, 185, 129, 0.15)";
            alertBorder = "var(--success)";
            break;
        case 'warning':
            alertColor = "var(--warning)";
            alertBg = "rgba(245, 158, 11, 0.15)";
            alertBorder = "var(--warning)";
            break;
    }
    
    alertPopup.style.background = alertBg;
    alertPopup.style.borderColor = alertBorder;
    alertText.style.color = alertColor;
    alertText.textContent = message;
    
    alertPopup.classList.add('show');
    
    // Auto-hide after 4 seconds
    setTimeout(() => {
        alertPopup.classList.remove('show');
    }, 4000);
}

/**
 * Close alert
 */
function closeAlert() {
    const alertPopup = document.getElementById("alertPopup");
    if (alertPopup) {
        alertPopup.classList.remove('show');
    }
}

/**
 * Set up real-time updates
 */
function setupRealTimeUpdates() {
    // Update data every 5 seconds
    setInterval(loadSecurityData, 5000);
    
    // Add periodic pulse to monitoring dot
    setInterval(() => {
        const monitorDot = document.getElementById("monitorDot");
        if (monitorDot) {
            monitorDot.style.transform = 'scale(1.3)';
            setTimeout(() => {
                monitorDot.style.transform = 'scale(1)';
            }, 200);
        }
    }, 3000);
}

/**
 * Set up message listeners for background script updates
 */
function setupMessageListeners() {
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
        switch (message.type) {
            case 'threat-detected':
                showAlert(`🚨 Threat: ${message.data.reasons ? message.data.reasons[0] : 'Unknown'}`, 'warning');
                loadSecurityData();
                break;
                
            case 'suspicious-detected':
                showAlert(`⚠️ Suspicious: ${message.data.reasons ? message.data.reasons[0] : 'Unknown'}`, 'warning');
                break;
                
            case 'dns-blocked':
                showAlert(`🚫 Blocked: ${message.data.domain}`, 'success');
                loadSecurityData();
                break;
                
            case 'security-stats-updated':
                updateUIWithSecurityData(message.data);
                break;
        }
    });
}

/**
 * Format time ago helper
 */
function formatTimeAgo(timestamp) {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
}

/**
 * Initialize on load
 */
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    if (tabs[0] && tabs[0].url) {
        // Don't auto-analyze on load
    }
});

console.log("🛡️ CyberShield popup loaded - Interactive UI with 3 Demo Levels!");

// =====================================================
// WEEK 2: ACTIVITY LOG SYSTEM
// =====================================================

// Activity Log State
let activityLogState = {
    filteredLogs: [],
    currentFilter: 'all',
    searchQuery: '',
    currentPage: 1,
    logsPerPage: 15
};

// Activity Log Data Structure
const activityLog = {
    events: [],
    
    add: function(type, domain, reason, action = 'Blocked') {
        const entry = {
            id: Date.now() + Math.random(),
            timestamp: Date.now(),
            type: type,
            domain: domain,
            reason: reason,
            action: action
        };
        
        this.events.unshift(entry);
        if (this.events.length > 500) {
            this.events = this.events.slice(0, 500);
        }
        
        this.save();
        return entry;
    },
    
    save: function() {
        try {
            localStorage.setItem('cybershield_activity_log', JSON.stringify(this.events));
        } catch (error) {
            console.error('Failed to save activity log:', error);
        }
    },
    
    load: function() {
        try {
            const saved = localStorage.getItem('cybershield_activity_log');
            if (saved) {
                this.events = JSON.parse(saved);
            }
        } catch (error) {
            console.error('Failed to load activity log:', error);
        }
    },
    
    clear: function() {
        this.events = [];
        this.save();
    },
    
    getFiltered: function(filter = 'all', search = '') {
        let filtered = this.events;
        
        if (filter !== 'all') {
            if (filter === 'blocked') {
                filtered = filtered.filter(e => e.type === 'blocked' || e.type === 'threat');
            } else if (filter === 'threats') {
                filtered = filtered.filter(e => e.type === 'threat');
            } else if (filter === 'warnings') {
                filtered = filtered.filter(e => e.type === 'warning');
            }
        }
        
        if (search.trim()) {
            const query = search.toLowerCase();
            filtered = filtered.filter(e => 
                e.domain.toLowerCase().includes(query) ||
                e.reason.toLowerCase().includes(query)
            );
        }
        
        return filtered;
    }
};

// Initialize Activity Log
function initializeActivityLog() {
    activityLog.load();
    setupActivityLogListeners();
    renderActivityLog();
    updateLogStats();
}

// Setup Activity Log Event Listeners
function setupActivityLogListeners() {
    // Filter tabs
    document.querySelectorAll('.log-filter-tab').forEach(tab => {
        tab.addEventListener('click', (e) => {
            document.querySelectorAll('.log-filter-tab').forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            activityLogState.currentFilter = e.target.dataset.filter;
            activityLogState.currentPage = 1;
            renderActivityLog();
            updateLogStats();
        });
    });
    
    // Search button
    const searchBtn = document.getElementById('logSearchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            document.getElementById('logSearchBox').style.display = 'flex';
            document.getElementById('logSearchInput').focus();
        });
    }
    
    // Search input
    const searchInput = document.getElementById('logSearchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            activityLogState.searchQuery = e.target.value;
            activityLogState.currentPage = 1;
            renderActivityLog();
            updateLogStats();
        });
    }
    
    // Search close
    const searchClose = document.getElementById('logSearchClose');
    if (searchClose) {
        searchClose.addEventListener('click', () => {
            document.getElementById('logSearchBox').style.display = 'none';
            activityLogState.searchQuery = '';
            document.getElementById('logSearchInput').value = '';
            renderActivityLog();
            updateLogStats();
        });
    }
    
    // Export button
    const exportBtn = document.getElementById('logExportBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportActivityLog);
    }
    
    // Clear button
    const clearBtn = document.getElementById('clearLogBtn');
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            if (confirm('Clear all activity logs?')) {
                activityLog.clear();
                renderActivityLog();
                updateLogStats();
                showAlert('✅ Activity log cleared', 'success');
            }
        });
    }
    
    // Pagination
    const prevBtn = document.getElementById('logPrevPage');
    const nextBtn = document.getElementById('logNextPage');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (activityLogState.currentPage > 1) {
                activityLogState.currentPage--;
                renderActivityLog();
                updatePagination();
            }
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(activityLogState.filteredLogs.length / activityLogState.logsPerPage);
            if (activityLogState.currentPage < totalPages) {
                activityLogState.currentPage++;
                renderActivityLog();
                updatePagination();
            }
        });
    }
}

// Render Activity Log
function renderActivityLog() {
    const logList = document.getElementById('activityLogList');
    if (!logList) return;
    
    activityLogState.filteredLogs = activityLog.getFiltered(
        activityLogState.currentFilter,
        activityLogState.searchQuery
    );
    
    const startIndex = (activityLogState.currentPage - 1) * activityLogState.logsPerPage;
    const endIndex = startIndex + activityLogState.logsPerPage;
    const pageLogs = activityLogState.filteredLogs.slice(startIndex, endIndex);
    
    logList.innerHTML = '';
    
    if (pageLogs.length === 0) {
        logList.innerHTML = `
            <div class="log-empty">
                <div class="log-empty-icon">📋</div>
                <div class="log-empty-text">No activity logs found</div>
            </div>
        `;
        updatePagination();
        return;
    }
    
    pageLogs.forEach((entry, index) => {
        const logEntry = createLogEntry(entry);
        logEntry.style.animationDelay = `${index * 0.05}s`;
        logList.appendChild(logEntry);
    });
    
    updatePagination();
}

// Create Log Entry Element
function createLogEntry(entry) {
    const div = document.createElement('div');
    div.className = `log-entry ${entry.type}`;
    
    const icon = getLogIcon(entry.type);
    const timeAgo = formatTimeAgo(entry.timestamp);
    
    div.innerHTML = `
        <div class="log-icon">${icon}</div>
        <div class="log-content">
            <div class="log-domain">${escapeHtml(entry.domain)}</div>
            <div class="log-reason">${escapeHtml(entry.reason)}</div>
        </div>
        <div class="log-time">${timeAgo}</div>
    `;
    
    return div;
}

// Get Icon for Log Type
function getLogIcon(type) {
    const icons = {
        'blocked': '🚫',
        'threat': '🚨',
        'warning': '⚠️',
        'info': 'ℹ️'
    };
    return icons[type] || 'ℹ️';
}

// Update Log Stats
function updateLogStats() {
    const totalCount = document.getElementById('logTotalCount');
    const filteredCount = document.getElementById('logFilteredCount');
    
    if (totalCount) {
        totalCount.textContent = `${activityLog.events.length} events`;
    }
    
    if (filteredCount) {
        const count = activityLogState.filteredLogs.length;
        if (activityLogState.currentFilter !== 'all' || activityLogState.searchQuery) {
            filteredCount.textContent = `Showing ${count}`;
        } else {
            filteredCount.textContent = 'Showing all';
        }
    }
}

// Update Pagination
function updatePagination() {
    const prevBtn = document.getElementById('logPrevPage');
    const nextBtn = document.getElementById('logNextPage');
    const pageInfo = document.getElementById('logPageInfo');
    
    const totalPages = Math.ceil(activityLogState.filteredLogs.length / activityLogState.logsPerPage);
    
    if (prevBtn) prevBtn.disabled = activityLogState.currentPage <= 1;
    if (nextBtn) nextBtn.disabled = activityLogState.currentPage >= totalPages;
    
    if (pageInfo) {
        pageInfo.textContent = `Page ${activityLogState.currentPage}/${Math.max(1, totalPages)}`;
    }
}

// Export Activity Log
function exportActivityLog() {
    const logs = activityLogState.filteredLogs;
    
    if (logs.length === 0) {
        showAlert('No logs to export', 'warning');
        return;
    }
    
    const headers = ['Timestamp', 'Type', 'Domain', 'Reason', 'Action'];
    const rows = logs.map(log => [
        new Date(log.timestamp).toISOString(),
        log.type,
        log.domain,
        log.reason,
        log.action
    ]);
    
    const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `cybershield-activity-log-${Date.now()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    
    showAlert(`📤 Exported ${logs.length} entries`, 'success');
}

// Utility: Escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add sample logs for demo
function addSampleLogs() {
    const sampleLogs = [
        { type: 'blocked', domain: 'malicious-site.com', reason: 'Known malicious domain', action: 'Blocked' },
        { type: 'threat', domain: 'phishing-login.net', reason: 'Phishing attempt detected', action: 'Blocked' },
        { type: 'warning', domain: 'suspicious-ad.com', reason: 'Suspicious advertisement', action: 'Filtered' },
        { type: 'blocked', domain: 'malware-download.org', reason: 'Malware distribution', action: 'Blocked' },
        { type: 'info', domain: 'safe-site.com', reason: 'Safe browsing verified', action: 'Allowed' },
        { type: 'warning', domain: 'trackingscript.biz', reason: 'Third-party tracker detected', action: 'Warning' },
        { type: 'threat', domain: 'fake-bank.org', reason: 'Phishing: Bank impersonation', action: 'Blocked' },
        { type: 'blocked', domain: 'keylogger-app.com', reason: 'Keylogger detected', action: 'Blocked' }
    ];
    
    sampleLogs.forEach((log, i) => {
        setTimeout(() => {
            activityLog.add(log.type, log.domain, log.reason, log.action);
            renderActivityLog();
            updateLogStats();
        }, i * 500);
    });
}

// Add to initializeUI function - add this line:
// initializeActivityLog();
// addSampleLogs(); // Uncomment for demo data

