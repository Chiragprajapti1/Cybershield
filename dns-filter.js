/**
 * CyberShield DNS Filter
 * Real-time DNS filtering and domain blocking
 */

class DNSFilter {
    constructor(threatIntelligence) {
        this.threatIntelligence = threatIntelligence;
        this.blockedDomains = new Set();
        this.blockedRequests = [];
        this.filterEnabled = true;
        this.dnsCache = new Map();
        this.blocklistUpdated = Date.now();
        
        // Initialize blocklist
        this.initializeBlocklist();
    }

    /**
     * Initialize the DNS blocklist
     */
    initializeBlocklist() {
        // Known malicious domains to block at DNS level
        const maliciousDomains = [
            'malware-tracking.com',
            'phishing-server.net',
            'exploit-distribution.org',
            'spam-hosting.biz',
            'trojan-command.com',
            'fake-security-check.com',
            'scam-downloads.net',
            'malicious-ads.org',
            'drive-by-download.com',
            'social-engineering.net'
        ];

        maliciousDomains.forEach(domain => {
            this.blockedDomains.add(domain);
        });

        console.log(`🛡️ CyberShield: DNS filter initialized with ${this.blockedDomains.size} blocked domains`);
    }

    /**
     * Check if domain should be blocked
     */
    async checkDomain(url) {
        if (!this.filterEnabled) {
            return { allowed: true, reason: 'filter_disabled' };
        }

        try {
            const domain = this.extractDomain(url);
            
            // Check cache first
            if (this.dnsCache.has(domain)) {
                return this.dnsCache.get(domain);
            }

            // Check against threat intelligence
            const reputation = await this.threatIntelligence.checkDomainReputation(url);
            
            let result = {
                allowed: true,
                domain: domain,
                url: url,
                threatLevel: reputation.confidence,
                reason: 'clean'
            };

            // Block if domain is known malicious
            if (this.blockedDomains.has(domain) || reputation.reputation === 'malicious') {
                result.allowed = false;
                result.reason = 'malicious_domain';
                result.blockedAt = Date.now();
                
                this.logBlockedRequest(url, domain, result.reason);
            }

            // Cache the result
            this.dnsCache.set(domain, result);
            
            // Clean old cache entries (keep last 1000)
            if (this.dnsCache.size > 1000) {
                const keys = Array.from(this.dnsCache.keys());
                keys.slice(0, keys.length - 1000).forEach(key => {
                    this.dnsCache.delete(key);
                });
            }

            return result;

        } catch (error) {
            console.error('DNS filter check failed:', error);
            return {
                allowed: true,
                reason: 'error',
                error: error.message
            };
        }
    }

    /**
     * Intercept and filter DNS requests
     */
    async filterDNSRequest(details) {
        try {
            const url = details.url;
            const domain = this.extractDomain(url);
            
            // Skip internal Chrome URLs
            if (url.startsWith('chrome') || url.startsWith('moz-extension') || url.startsWith('chrome-extension')) {
                return { allow: true };
            }

            const result = await this.checkDomain(url);
            
            if (!result.allowed) {
                console.warn(`🚫 CyberShield: DNS BLOCKED ${domain} - ${result.reason}`);
                
                // Show notification
                chrome.notifications.create({
                    type: "basic",
                    iconUrl: "icons/icon128.png",
                    title: "CyberShield DNS Alert",
                    message: `Blocked access to malicious domain: ${domain}`
                });

                // Notify popup
                chrome.runtime.sendMessage({
                    type: 'dns-blocked',
                    data: {
                        domain: domain,
                        url: url,
                        reason: result.reason,
                        timestamp: Date.now()
                    }
                });

                return { 
                    cancel: true,
                    redirectUrl: 'data:text/html,<h1>CyberShield: Access Blocked</h1><p>This domain has been blocked for security reasons.</p>'
                };
            }

            return { allow: true };

        } catch (error) {
            console.error('DNS filtering error:', error);
            return { allow: true }; // Fail open for availability
        }
    }

    /**
     * Extract domain from URL
     */
    extractDomain(url) {
        try {
            const urlObj = new URL(url);
            let domain = urlObj.hostname.toLowerCase();
            
            // Remove subdomains for top-level blocking
            const parts = domain.split('.');
            if (parts.length > 2) {
                // Keep main domain + TLD (e.g., example.com)
                domain = parts.slice(-2).join('.');
            }
            
            return domain;
        } catch (error) {
            // Fallback for invalid URLs
            const match = url.match(/https?:\/\/([^\/]+)/);
            return match ? match[1].toLowerCase() : url;
        }
    }

    /**
     * Log blocked DNS request
     */
    logBlockedRequest(url, domain, reason) {
        const blockedRequest = {
            url: url,
            domain: domain,
            reason: reason,
            timestamp: Date.now(),
            blockedAt: new Date().toISOString()
        };

        this.blockedRequests.push(blockedRequest);

        // Keep only last 100 blocked requests
        if (this.blockedRequests.length > 100) {
            this.blockedRequests = this.blockedRequests.slice(-100);
        }
    }

    /**
     * Add domain to blocklist
     */
    addToBlocklist(domain, reason = 'manual_block') {
        const cleanDomain = domain.toLowerCase().trim();
        
        if (!this.blockedDomains.has(cleanDomain)) {
            this.blockedDomains.add(cleanDomain);
            this.blocklistUpdated = Date.now();
            
            console.log(`➕ CyberShield: Added ${cleanDomain} to DNS blocklist`);
            
            // Clear DNS cache for this domain
            this.dnsCache.delete(cleanDomain);
            
            return { success: true, domain: cleanDomain };
        } else {
            return { success: false, reason: 'already_blocked' };
        }
    }

    /**
     * Remove domain from blocklist
     */
    removeFromBlocklist(domain) {
        const cleanDomain = domain.toLowerCase().trim();
        
        if (this.blockedDomains.has(cleanDomain)) {
            this.blockedDomains.delete(cleanDomain);
            this.blocklistUpdated = Date.now();
            
            console.log(`➖ CyberShield: Removed ${cleanDomain} from DNS blocklist`);
            
            // Clear DNS cache for this domain
            this.dnsCache.delete(cleanDomain);
            
            return { success: true, domain: cleanDomain };
        } else {
            return { success: false, reason: 'not_in_blocklist' };
        }
    }

    /**
     * Get blocklist statistics
     */
    getStatistics() {
        return {
            totalBlockedDomains: this.blockedDomains.size,
            totalBlockedRequests: this.blockedRequests.length,
            filterEnabled: this.filterEnabled,
            blocklistUpdated: this.blocklistUpdated,
            cachedDomains: this.dnsCache.size,
            recentBlocks: this.blockedRequests.slice(-10).map(req => ({
                domain: req.domain,
                reason: req.reason,
                timestamp: req.timestamp
            }))
        };
    }

    /**
     * Get all blocked domains
     */
    getBlocklist() {
        return Array.from(this.blockedDomains).sort();
    }

    /**
     * Enable/disable DNS filtering
     */
    setFilterEnabled(enabled) {
        this.filterEnabled = enabled;
        console.log(`🔧 CyberShield: DNS filtering ${enabled ? 'enabled' : 'disabled'}`);
        
        return { 
            success: true, 
            filterEnabled: this.filterEnabled 
        };
    }

    /**
     * Import blocklist from external source
     */
    async importBlocklist(urls) {
        try {
            const beforeCount = this.blockedDomains.size;
            let imported = 0;
            let errors = 0;

            for (const url of urls) {
                try {
                    const domain = this.extractDomain(url);
                    this.blockedDomains.add(domain);
                    imported++;
                } catch (error) {
                    console.warn(`Failed to import domain: ${url}`, error);
                    errors++;
                }
            }

            this.blocklistUpdated = Date.now();
            
            const result = {
                success: true,
                beforeCount: beforeCount,
                afterCount: this.blockedDomains.size,
                imported: imported,
                errors: errors,
                timestamp: Date.now()
            };

            console.log(`📥 CyberShield: Blocklist import complete - ${imported} domains added`);
            
            return result;

        } catch (error) {
            console.error('Blocklist import failed:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }

    /**
     * Export current blocklist
     */
    exportBlocklist() {
        return {
            domains: Array.from(this.blockedDomains).sort(),
            exportedAt: Date.now(),
            totalDomains: this.blockedDomains.size,
            version: '1.0.0'
        };
    }

    /**
     * Clean up old cache entries
     */
    cleanupCache() {
        const now = Date.now();
        const maxAge = 24 * 60 * 60 * 1000; // 24 hours
        
        let cleaned = 0;
        for (const [domain, result] of this.dnsCache.entries()) {
            if (now - (result.timestamp || 0) > maxAge) {
                this.dnsCache.delete(domain);
                cleaned++;
            }
        }
        
        console.log(`🧹 CyberShield: Cleaned ${cleaned} old cache entries`);
        
        return {
            cleaned: cleaned,
            remainingCache: this.dnsCache.size
        };
    }
}

// Export for use in background script
if (typeof module !== 'undefined' && module.exports) {
    module.exports = DNSFilter;
}
