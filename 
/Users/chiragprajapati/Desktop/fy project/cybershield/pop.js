/**
 * CyberShield - Modern Interactive Popup Script
 * Enhanced network security monitoring interface
 * Now with Demo Mode to showcase all traffic types!
 */

document.addEventListener("DOMContentLoaded", () => {
    // Initialize UI with animations
    initializeUI();
    
    // Load initial data
    loadSecurityData();
    
    // Set up real-time updates
    setupRealTimeUpdates();
    
    // Set up message listeners
    setupMessageListeners();
});

/**
 * Initialize all UI components and event listeners
 */
function initializeUI() {
    // Add entrance animations
    const elements = document.querySelectorAll('.status-card, .stats-grid, .risk-card, .monitor-bar, .activity-card, .quick-actions, .footer');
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

    // Settings, export, DNS toggle, and Demo buttons
    const settingsBtn = document.getElementById("settingsBtn");
    const exportBtn = document.getElementById("exportBtn");
    const dnsToggleBtn = document.getElementById("dnsToggleBtn");
    const demoBtn = document.getElementById("demoBtn");
    
    if (settingsBtn) {
        settingsBtn.addEventListener("click", () => showAlert("Settings panel coming soon! 🎉"));
    }
    if (exportBtn) {
        exportBtn.addEventListener("click", exportData);
    }
    if (dnsToggleBtn) {
        dnsToggleBtn.addEventListener("click", toggleDNSFilter);
    }
    if (demoBtn) {
        demoBtn.addEventListener("click", runDemoMode);
    }

    // Add hover effects to stat cards
    document.querySelectorAll('.stat-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-4px) scale(1.02)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Add click effects to action buttons
    document.querySelectorAll('.action-btn, .footer-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    console.log("🎨 CyberShield UI initialized");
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
    
    // Add sample activity items for demo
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
    
    // Add recent DNS blocks
    if (data.dns && data.dns.recentBlocks) {
        data.dns.recentBlocks.forEach(block => {
            recentActivity.push({
                icon: "🚫",
                text: `Blocked: ${block.domain}`,
                time: formatTimeAgo(block.timestamp)
            });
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
        dnsToggleBtn.style.background = 'var(--bg-hover)';
        dnsToggleBtn.style.borderColor = 'var(--border-color)';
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
 * DEMO MODE - Show all different types of traffic results!
 */
function runDemoMode() {
    showAlert('🎬 Demo Mode: Showing all traffic types!', 'info');
    
    // Demo data for different traffic types
    const demoScenarios = [
        {
            name: "🔴 MALICIOUS SITE",
            score: 95,
            status: "HIGH RISK",
            statusClass: "high",
            details: "🚨 Known malware distribution site detected!",
            icon: "☠️"
        },
        {
            name: "🟡 PHISHING SITE",
            score: 65,
            status: "CAUTION",
            statusClass: "medium",
            details: "⚠️ Suspicious login page detected",
            icon: "🎣"
        },
        {
            name: "🟢 SAFE SITE",
            score: 5,
            status: "SAFE",
            statusClass: "safe",
            details: "✅ No threats detected - Website is legitimate",
            icon: "✅"
        },
        {
            name: "🔵 NORMAL TRAFFIC",
            score: 0,
            status: "SAFE",
            statusClass: "safe",
            details: "📊 Regular web browsing - All clear",
            icon: "🌐"
        }
    ];
    
    let scenarioIndex = 0;
    
    // Show first scenario immediately
    showDemoScenario(demoScenarios[0], 0);
    
    // Update stats
    updateDemoStats(0);
    
    // Cycle through all scenarios every 3 seconds
    const demoInterval = setInterval(() => {
        scenarioIndex++;
        
        if (scenarioIndex >= demoScenarios.length) {
            scenarioIndex = 0;
            // Reset stats on loop
            resetDemoStats();
        }
        
        const scenario = demoScenarios[scenarioIndex];
        showDemoScenario(scenario, scenarioIndex);
        updateDemoStats(scenarioIndex);
        
    }, 3000);
    
    // Stop demo after 20 seconds
    setTimeout(() => {
        clearInterval(demoInterval);
        showAlert('🎬 Demo Mode ended! Click "Demo" to run again.', 'info');
    }, 20000);
}

/**
 * Show a demo scenario
 */
function showDemoScenario(scenario, index) {
    const riskCircle = document.getElementById("riskCircle");
    const riskScoreEl = document.getElementById("currentRiskScore");
    const statusEl = document.getElementById("currentStatus");
    const detailsEl = document.getElementById("currentDetails");
    
    if (!riskCircle || !riskScoreEl || !statusEl || !detailsEl) return;
    
    // Update risk circle
    riskCircle.className = 'risk-circle';
    if (scenario.score >= 70) {
        riskCircle.classList.add('high');
    } else if (scenario.score >= 40) {
        riskCircle.classList.add('medium');
    } else {
        riskCircle.classList.add('safe');
    }
    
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
    
    // Update status
    statusEl.textContent = scenario.status;
    statusEl.className = `risk-status ${scenario.statusClass}`;
    detailsEl.textContent = scenario.details;
    
    // Add bounce animation
    riskCircle.classList.add('bounce');
    setTimeout(() => {
        riskCircle.classList.remove('bounce');
    }, 600);
}

/**
 * Update demo statistics
 */
function updateDemoStats(index) {
    const totalRequests = document.getElementById("totalRequests");
    const blockedRequests = document.getElementById("blockedRequests");
    const threatsDetected = document.getElementById("threatsDetected");
    const requestsPerMin = document.getElementById("requestsPerMin");
    const threatsPerMin = document.getElementById("threatsPerMin");
    const filterEfficiency = document.getElementById("filterEfficiency");
    
    const demoData = [
        { requests: 12543, blocked: 89, threats: 45, reqMin: 42, thrMin: 3, efficiency: 97 },
        { requests: 12580, blocked: 92, threats: 48, reqMin: 45, thrMin: 4, efficiency: 96 },
        { requests: 12615, blocked: 92, threats: 48, reqMin: 48, thrMin: 4, efficiency: 97 },
        { requests: 12650, blocked: 92, threats: 48, reqMin: 50, thrMin: 4, efficiency: 97 }
    ];
    
    const data = demoData[index];
    
    if (totalRequests) animateNumber(totalRequests, data.requests);
    if (blockedRequests) animateNumber(blockedRequests, data.blocked);
    if (threatsDetected) animateNumber(threatsDetected, data.threats);
    if (requestsPerMin) animateNumber(requestsPerMin, data.reqMin);
    if (threatsPerMin) animateNumber(threatsPerMin, data.thrMin);
    if (filterEfficiency) filterEfficiency.textContent = `${data.efficiency}%`;
    
    // Update activity list with demo data
    updateDemoActivity(index);
}

/**
 * Update demo activity list
 */
function updateDemoActivity(index) {
    const activityList = document.getElementById("activityList");
    if (!activityList) return;
    
    const activities = [
        [
            { icon: "🚫", text: "Blocked: malware-site.com", time: "Just now" },
            { icon: "⚠️", text: "Suspicious script detected", time: "2s ago" },
            { icon: "🌐", text: "Google.com - Safe", time: "5s ago" }
        ],
        [
            { icon: "🎣", text: "Phishing: fake-bank.com", time: "Just now" },
            { icon: "⚠️", text: "Suspicious redirect", time: "3s ago" },
            { icon: "🌐", text: "Suspicious login form", time: "8s ago" }
        ],
        [
            { icon: "✅", text: "github.com - Safe", time: "Just now" },
            { icon: "🌐", text: "google.com - Safe", time: "2s ago" },
            { icon: "🛡️", text: "All traffic clean", time: "5s ago" }
        ],
        [
            { icon: "📊", text: "Request processed", time: "Just now" },
            { icon: "🌐", text: "Regular browsing", time: "1s ago" },
            { icon: "✅", text: "Connection secure", time: "3s ago" }
        ]
    ];
    
    const currentActivities = activities[index];
    
    activityList.innerHTML = "";
    
    currentActivities.forEach((activity, i) => {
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

/**
 * Reset demo statistics
 */
function resetDemoStats() {
    const totalRequests = document.getElementById("totalRequests");
    const blockedRequests = document.getElementById("blockedRequests");
    const threatsDetected = document.getElementById("threatsDetected");
    const requestsPerMin = document.getElementById("requestsPerMin");
    const threatsPerMin = document.getElementById("threatsPerMin");
    const filterEfficiency = document.getElementById("filterEfficiency");
    
    if (totalRequests) totalRequests.textContent = "0";
    if (blockedRequests) blockedRequests.textContent = "0";
    if (threatsDetected) threatsDetected.textContent = "0";
    if (requestsPerMin) requestsPerMin.textContent = "0";
    if (threatsPerMin) threatsPerMin.textContent = "0";
    if (filterEfficiency) filterEfficiency.textContent = "100%";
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
 * Export data
 */
async function exportData() {
    try {
        const response = await chrome.runtime.sendMessage({ type: 'get-security-stats' });
        const dataStr = JSON.stringify(response, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        
        const url = URL.createObjectURL(dataBlob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cybershield-export-${new Date().toISOString().split('T')[0]}.json`;
        a.click();
        URL.revokeObjectURL(url);
        
        showAlert('✅ Security data exported!', 'success');
    } catch (error) {
        console.error('Export failed:', error);
        showAlert('Failed to export data', 'error');
    }
}

/**
 * Set up real-time updates
 */
function setupRealTimeUpdates() {
    // Update data every 3 seconds
    setInterval(loadSecurityData, 3000);
    
    // Add periodic pulse to monitoring dot
    setInterval(() => {
        const monitorDot = document.getElementById("monitorDot");
        if (monitorDot) {
            monitorDot.style.transform = 'scale(1.3)';
            setTimeout(() => {
                monitorDot.style.transform = 'scale(1)';
            }, 200);
        }
    }, 2000);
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
        // Auto-analyze current page after a short delay (optional)
        setTimeout(() => {
            // Uncomment the line below to auto-analyze on load
            // analyzeCurrentPage();
        }, 500);
    }
});

console.log("🛡️ CyberShield popup loaded - Interactive UI ready with Demo Mode!");

