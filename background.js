// CyberShield Enhanced Background Script
// Advanced network security monitoring and protection

// Import security modules
importScripts('traffic-monitor.js');
importScripts('threat-intelligence.js');
importScripts('dns-filter.js');
importScripts('content-filter.js');

// Initialize security components
const trafficMonitor = new TrafficMonitor();
const threatIntelligence = new ThreatIntelligence();
const dnsFilter = new DNSFilter(threatIntelligence);
const contentFilter = new ContentFilter();

// Global security state
let isSecurityActive = true;
let securityStats = {
    startTime: Date.now(),
    totalRequests: 0,
    blockedRequests: 0,
    threatsDetected: 0,
    lastActivity: null
};

// Initialize CyberShield
chrome.runtime.onInstalled.addListener((details) => {
    console.log("🛡️ CyberShield v2.0 installed – Advanced network protection active");
    
    // Start network monitoring
    if (isSecurityActive) {
        trafficMonitor.startMonitoring();
    }
    
    // Initialize notification settings
    chrome.notifications.create({
        type: "basic",
        iconUrl: "icons/icon128.png",
        title: "CyberShield Activated",
        message: "Advanced network security monitoring is now active"
    });

    // Store initial settings
    chrome.storage.sync.set({
        securityEnabled: true,
        threatLevel: 'medium',
        notificationsEnabled: true,
        autoBlock: true
    });
});

// Message handler for popup communication
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    handleMessage(request, sender, sendResponse);
    return true; // Keep message channel open for async responses
});

/**
 * Handle messages from popup and content scripts
 */
async function handleMessage(request, sender, sendResponse) {
    try {
        switch (request.type) {
            case 'get-security-stats':
                sendResponse(await getSecurityStats());
                break;
                
            case 'toggle-security':
                await toggleSecurity(request.enabled);
                sendResponse({ success: true, enabled: isSecurityActive });
                break;
                
            case 'get-traffic-data':
                sendResponse(trafficMonitor.getStatistics());
                break;
                
            case 'get-threat-intelligence':
                sendResponse(threatIntelligence.getStatistics());
                break;
                
            case 'get-dns-filter':
                sendResponse(dnsFilter.getStatistics());
                break;
                
            case 'get-content-filter':
                sendResponse(contentFilter.getStatistics());
                break;
                
            case 'scan-url':
                sendResponse(await scanUrl(request.url));
                break;
                
            case 'add-domain-block':
                const result = dnsFilter.addToBlocklist(request.domain, request.reason || 'manual');
                sendResponse(result);
                break;
                
            case 'remove-domain-block':
                const removeResult = dnsFilter.removeFromBlocklist(request.domain);
                sendResponse(removeResult);
                break;
                
            case 'get-blocklist':
                sendResponse(dnsFilter.getBlocklist());
                break;
                
            case 'clear-history':
                clearSecurityHistory();
                sendResponse({ success: true });
                break;
                
            default:
                sendResponse({ error: 'Unknown message type' });
        }
    } catch (error) {
        console.error('Message handling error:', error);
        sendResponse({ error: error.message });
    }
}

/**
 * Get comprehensive security statistics
 */
async function getSecurityStats() {
    const trafficStats = trafficMonitor.getStatistics();
    const threatStats = threatIntelligence.getStatistics();
    const dnsStats = dnsFilter.getStatistics();
    const contentStats = contentFilter.getStatistics();
    
    return {
        overall: {
            isActive: isSecurityActive,
            uptime: Date.now() - securityStats.startTime,
            lastActivity: securityStats.lastActivity
        },
        traffic: trafficStats,
        threats: threatStats,
        dns: dnsStats,
        content: contentStats,
        combined: {
            totalRequests: trafficStats.totalRequests,
            blockedRequests: trafficStats.blockedRequests + dnsStats.totalBlockedRequests,
            threatsDetected: trafficStats.suspiciousRequests + contentStats.filteredRequests,
            activeFilters: [
                trafficStats.isMonitoring ? 'Traffic Monitor' : null,
                dnsStats.filterEnabled ? 'DNS Filter' : null,
                'Content Filter'
            ].filter(Boolean)
        }
    };
}

/**
 * Toggle security monitoring on/off
 */
async function toggleSecurity(enabled) {
    isSecurityActive = enabled;
    
    if (enabled) {
        trafficMonitor.startMonitoring();
        dnsFilter.setFilterEnabled(true);
        console.log('🟢 CyberShield: Security monitoring enabled');
    } else {
        trafficMonitor.stopMonitoring();
        dnsFilter.setFilterEnabled(false);
        console.log('🔴 CyberShield: Security monitoring disabled');
    }
    
    // Update storage
    await chrome.storage.sync.set({ securityEnabled: enabled });
}

/**
 * Scan URL for threats
 */
async function scanUrl(url) {
    try {
        // Check domain reputation
        const domainReputation = await threatIntelligence.checkDomainReputation(url);
        
        // Check SSL certificate
        const sslInfo = await threatIntelligence.checkSSLCertificate(url);
        
        // Perform DNS check
        const dnsResult = await dnsFilter.checkDomain(url);
        
        // Calculate overall risk score
        let riskScore = 0;
        const reasons = [];
        
        if (domainReputation.reputation === 'malicious') {
            riskScore += 50;
            reasons.push('Known malicious domain');
        }
        
        if (!dnsResult.allowed) {
            riskScore += 40;
            reasons.push('Blocked by DNS filter');
        }
        
        if (!sslInfo.isSecure) {
            riskScore += 20;
            reasons.push('Insecure connection');
        }
        
        if (riskScore > 100) riskScore = 100;
        
        return {
            url: url,
            riskScore: riskScore,
            reputation: domainReputation,
            ssl: sslInfo,
            dns: dnsResult,
            reasons: reasons,
            scanTime: Date.now()
        };
        
    } catch (error) {
        console.error('URL scan failed:', error);
        return {
            url: url,
            riskScore: 100,
            error: error.message,
            reasons: ['Scan failed'],
            scanTime: Date.now()
        };
    }
}

/**
 * Clear all security history
 */
function clearSecurityHistory() {
    trafficMonitor.clearHistory();
    contentFilter.clearHistory();
    dnsFilter.cleanupCache();
    
    securityStats = {
        startTime: Date.now(),
        totalRequests: 0,
        blockedRequests: 0,
        threatsDetected: 0,
        lastActivity: null
    };
    
    console.log('🧹 CyberShield: All security history cleared');
}

// Enhanced download protection
chrome.downloads.onCreated.addListener(async (downloadItem) => {
    console.log("📥 New download detected:", downloadItem.filename);

    const fileUrl = downloadItem.url;

    // Ignore internal Chrome downloads
    if (!fileUrl || fileUrl.startsWith("chrome")) return;

    try {
        // Scan download URL
        const scanResult = await scanUrl(fileUrl);
        
        if (scanResult.riskScore >= 70) {
            console.warn("⚠ High-risk download detected!");
            
            // Cancel download if auto-block is enabled
            chrome.storage.sync.get(['autoBlock'], (result) => {
                if (result.autoBlock) {
                    chrome.downloads.cancel(downloadItem.id, () => {
                        console.log("🚫 Download cancelled due to security risk");
                    });
                }
            });
            
            // Show security notification
            chrome.notifications.create({
                type: "basic",
                iconUrl: "icons/icon128.png",
                title: "CyberShield Download Alert",
                message: `Blocked suspicious download: ${scanResult.reasons.join(', ')}`
            });
            
        } else {
            console.log("✅ Download appears safe");
        }

    } catch (error) {
        console.error("Enhanced download scan failed:", error);
    }
});

// Monitor tab updates for security analysis
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
    if (changeInfo.status === 'complete' && tab.url && isSecurityActive) {
        // Analyze completed page load
        setTimeout(async () => {
            try {
                const scanResult = await scanUrl(tab.url);
                if (scanResult.riskScore >= 60) {
                    console.warn(`🚨 High-risk page detected: ${tab.url}`);
                    
                    chrome.notifications.create({
                        type: "basic",
                        iconUrl: "icons/icon128.png",
                        title: "CyberShield Page Alert",
                        message: `Potentially dangerous page detected`
                    });
                }
            } catch (error) {
                console.error('Page security analysis failed:', error);
            }
        }, 2000); // Wait 2 seconds for page to fully load
    }
});

// Periodic security health check
setInterval(async () => {
    try {
        // Update last activity timestamp
        securityStats.lastActivity = Date.now();
        
        // Clean up old data
        dnsFilter.cleanupCache();
        
        // Update threat database periodically
        if (Date.now() - threatIntelligence.lastUpdated > 3600000) { // 1 hour
            await threatIntelligence.updateThreatDatabase();
        }
        
    } catch (error) {
        console.error('Security health check failed:', error);
    }
}, 300000); // Every 5 minutes

// Handle extension startup
chrome.runtime.onStartup.addListener(() => {
    console.log("🚀 CyberShield startup - Resuming network protection");
    
    // Restore settings
    chrome.storage.sync.get(['securityEnabled'], (result) => {
        if (result.securityEnabled !== false) {
            isSecurityActive = true;
            trafficMonitor.startMonitoring();
            dnsFilter.setFilterEnabled(true);
        }
    });
});

console.log("🛡️ CyberShield background script loaded - Network security active");
