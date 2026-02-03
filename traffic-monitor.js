/**
 * CyberShield Traffic Monitor
 * Real-time network traffic analysis and threat detection
 */

class TrafficMonitor {
    constructor() {
        this.requestCount = 0;
        this.suspiciousRequests = [];
        this.blockedRequests = 0;
        this.safeRequests = 0;
        this.requestHistory = [];
        this.maxHistorySize = 1000;
        this.isMonitoring = false;
        
        // Initialize threat patterns
        this.threatPatterns = {
            malware_domains: [
                'malware', 'virus', 'trojan', 'exploit', 'hack', 'phish',
                'suspicious', 'dangerous', 'malicious'
            ],
            suspicious_extensions: [
                '.exe', '.bat', '.cmd', '.scr', '.vbs', '.js', '.jar',
                '.ps1', '.apk', '.pkg', '.dmg'
            ],
            phishing_keywords: [
                'login', 'signin', 'verify', 'account', 'bank', 'password',
                'security', 'update', 'confirm', 'urgent'
            ]
        };
    }

    /**
     * Start monitoring network traffic
     */
    startMonitoring() {
        if (this.isMonitoring) return;

        console.log('🔍 CyberShield: Starting network traffic monitoring...');
        this.isMonitoring = true;

        // Monitor all HTTP requests
        chrome.webRequest.onBeforeRequest.addListener(
            this.analyzeRequest.bind(this),
            { urls: ["<all_urls>"] },
            ["blocking"]
        );

        // Monitor response headers
        chrome.webRequest.onHeadersReceived.addListener(
            this.analyzeResponse.bind(this),
            { urls: ["<all_urls>"] }
        );

        // Monitor completed requests
        chrome.webRequest.onCompleted.addListener(
            this.requestCompleted.bind(this),
            { urls: ["<all_urls>"] }
        );
    }

    /**
     * Stop monitoring network traffic
     */
    stopMonitoring() {
        if (!this.isMonitoring) return;

        console.log('🛑 CyberShield: Stopping network traffic monitoring...');
        this.isMonitoring = false;

        chrome.webRequest.onBeforeRequest.removeListener(this.analyzeRequest);
        chrome.webRequest.onHeadersReceived.removeListener(this.analyzeResponse);
        chrome.webRequest.onCompleted.removeListener(this.requestCompleted);
    }

    /**
     * Analyze incoming requests
     */
    analyzeRequest(details) {
        this.requestCount++;
        
        const request = {
            id: details.requestId,
            url: details.url,
            method: details.method,
            type: details.type,
            timestamp: Date.now(),
            source: details.frameId === 0 ? 'main_frame' : 'sub_frame',
            tabId: details.tabId
        };

        const threatLevel = this.assessThreatLevel(request);
        
        // Add to history
        this.addToHistory(request);
        
        // Handle high-risk requests
        if (threatLevel >= 80) {
            this.handleHighRiskRequest(request, threatLevel);
            return { cancel: true }; // Block the request
        }
        
        // Log suspicious but allowable requests
        if (threatLevel >= 50) {
            this.logSuspiciousRequest(request, threatLevel);
        } else {
            this.safeRequests++;
        }

        return {}; // Allow the request
    }

    /**
     * Analyze response headers
     */
    analyzeResponse(details) {
        const headers = details.responseHeaders || [];
        
        // Check for suspicious headers
        const suspiciousHeaders = [
            'x-frame-options',
            'content-security-policy',
            'x-content-type-options'
        ];

        const securityHeaders = {};
        headers.forEach(header => {
            if (suspiciousHeaders.includes(header.name.toLowerCase())) {
                securityHeaders[header.name.toLowerCase()] = header.value;
            }
        });

        return { responseHeaders: headers };
    }

    /**
     * Request completed callback
     */
    requestCompleted(details) {
        // Analyze successful requests for additional insights
        if (details.statusCode >= 400) {
            console.warn(`⚠️ CyberShield: Failed request detected - ${details.url} (${details.statusCode})`);
        }
    }

    /**
     * Assess threat level of a request
     */
    assessThreatLevel(request) {
        let threatScore = 0;
        const reasons = [];

        // Check URL against threat patterns
        const url = request.url.toLowerCase();
        
        // 1. Check for suspicious domains
        this.threatPatterns.malware_domains.forEach(pattern => {
            if (url.includes(pattern)) {
                threatScore += 30;
                reasons.push(`Suspicious domain pattern: ${pattern}`);
            }
        });

        // 2. Check file extensions
        this.threatPatterns.suspicious_extensions.forEach(ext => {
            if (url.includes(ext)) {
                threatScore += 40;
                reasons.push(`Dangerous file type: ${ext}`);
            }
        });

        // 3. Check for phishing indicators
        this.threatPatterns.phishing_keywords.forEach(keyword => {
            if (url.includes(keyword)) {
                threatScore += 25;
                reasons.push(`Phishing keyword detected: ${keyword}`);
            }
        });

        // 4. URL length analysis
        if (url.length > 200) {
            threatScore += 20;
            reasons.push('Extremely long URL');
        } else if (url.length > 150) {
            threatScore += 10;
            reasons.push('Unusually long URL');
        }

        // 5. Check for IP addresses instead of domains
        if (url.match(/https?:\/\/\d+\.\d+\.\d+\.\d+/)) {
            threatScore += 35;
            reasons.push('IP address used instead of domain');
        }

        // 6. Check for URL encoding abuse
        if ((url.match(/%[0-9A-Fa-f]{2}/g) || []).length > 5) {
            threatScore += 15;
            reasons.push('Excessive URL encoding');
        }

        // 7. Check request type
        if (request.type === 'xmlhttprequest' && url.includes('login')) {
            threatScore += 30;
            reasons.push('AJAX login request');
        }

        // 8. Check for suspicious query parameters
        const suspiciousParams = ['cmd', 'exec', 'eval', 'script', 'javascript'];
        suspiciousParams.forEach(param => {
            if (url.includes(param + '=')) {
                threatScore += 25;
                reasons.push(`Suspicious parameter: ${param}`);
            }
        });

        request.threatScore = Math.min(threatScore, 100);
        request.threatReasons = reasons;
        
        return threatScore;
    }

    /**
     * Handle high-risk requests
     */
    handleHighRiskRequest(request, threatLevel) {
        this.blockedRequests++;
        
        console.warn(`🚨 CyberShield: BLOCKED high-risk request (${threatLevel}%)`);
        console.warn(`URL: ${request.url}`);
        console.warn(`Reasons: ${request.threatReasons.join(', ')}`);

        // Send notification
        chrome.notifications.create({
            type: "basic",
            iconUrl: "icons/icon128.png",
            title: "CyberShield Alert",
            message: `Blocked malicious request: ${request.url.substring(0, 50)}...`
        });

        // Store blocked request
        this.suspiciousRequests.push({
            ...request,
            action: 'blocked',
            threatLevel,
            blockedAt: Date.now()
        });

        // Notify popup if open
        chrome.runtime.sendMessage({
            type: 'threat-detected',
            data: {
                url: request.url,
                threatLevel,
                reasons: request.threatReasons,
                action: 'blocked'
            }
        });
    }

    /**
     * Log suspicious requests
     */
    logSuspiciousRequest(request, threatLevel) {
        console.warn(`⚠️ CyberShield: Suspicious request detected (${threatLevel}%)`);
        console.warn(`URL: ${request.url}`);
        
        this.suspiciousRequests.push({
            ...request,
            action: 'flagged',
            threatLevel,
            flaggedAt: Date.now()
        });

        // Notify popup if open
        chrome.runtime.sendMessage({
            type: 'suspicious-detected',
            data: {
                url: request.url,
                threatLevel,
                reasons: request.threatReasons,
                action: 'flagged'
            }
        });
    }

    /**
     * Add request to history
     */
    addToHistory(request) {
        this.requestHistory.push(request);
        
        // Maintain history size limit
        if (this.requestHistory.length > this.maxHistorySize) {
            this.requestHistory = this.requestHistory.slice(-this.maxHistorySize);
        }
    }

    /**
     * Get statistics
     */
    getStatistics() {
        const recentRequests = this.requestHistory.filter(
            req => Date.now() - req.timestamp < 300000 // Last 5 minutes
        );

        const threatDistribution = {
            safe: 0,
            low: 0,
            medium: 0,
            high: 0
        };

        recentRequests.forEach(req => {
            const score = req.threatScore || 0;
            if (score < 20) threatDistribution.safe++;
            else if (score < 40) threatDistribution.low++;
            else if (score < 70) threatDistribution.medium++;
            else threatDistribution.high++;
        });

        return {
            totalRequests: this.requestCount,
            blockedRequests: this.blockedRequests,
            safeRequests: this.safeRequests,
            suspiciousRequests: this.suspiciousRequests.length,
            isMonitoring: this.isMonitoring,
            recentActivity: recentRequests.length,
            threatDistribution,
            lastUpdated: Date.now()
        };
    }

    /**
     * Get recent suspicious activity
     */
    getRecentSuspiciousActivity(limit = 10) {
        return this.suspiciousRequests
            .sort((a, b) => b.timestamp - a.timestamp)
            .slice(0, limit);
    }

    /**
     * Clear history and statistics
     */
    clearHistory() {
        this.requestCount = 0;
        this.suspiciousRequests = [];
        this.blockedRequests = 0;
        this.safeRequests = 0;
        this.requestHistory = [];
        
        console.log('🧹 CyberShield: Traffic history cleared');
    }
}

// Export for use in background script
if (typeof module !== 'undefined' && module.exports) {
    module.exports = TrafficMonitor;
}
