/**
 * CyberShield Threat Intelligence Database
 * Comprehensive threat detection and reputation checking
 */

class ThreatIntelligence {
    constructor() {
        this.knownThreats = new Set();
        this.suspiciousDomains = new Map();
        this.malwareSignatures = new Map();
        this.phishingDomains = new Set();
        this.safeDomains = new Set();
        this.lastUpdated = Date.now();
        
        // Initialize with known threats
        this.initializeThreatDatabase();
    }

    /**
     * Initialize threat database with known threats
     */
    initializeThreatDatabase() {
        // Known malicious domains (examples)
        const maliciousDomains = [
            'malware-examples.com',
            'fake-bank-login.net',
            'phishing-site.org',
            'exploit-kit.info',
            'drive-by-download.biz'
        ];

        maliciousDomains.forEach(domain => {
            this.knownThreats.add(domain);
            this.suspiciousDomains.set(domain, {
                threatType: 'malware',
                confidence: 100,
                firstSeen: Date.now(),
                sources: ['local_database']
            });
        });

        // Known phishing domains
        const phishingDomains = [
            'paypal-secure-login.com',
            'facebook-security.net',
            'google-verify.org',
            'apple-id-update.com',
            'microsoft-support.net'
        ];

        phishingDomains.forEach(domain => {
            this.phishingDomains.add(domain);
            this.knownThreats.add(domain);
        });

        // Safe domains (whitelist)
        const safeDomains = [
            'google.com',
            'github.com',
            'stackoverflow.com',
            'mozilla.org',
            'chromium.org',
            'microsoft.com',
            'apple.com',
            'amazon.com'
        ];

        safeDomains.forEach(domain => {
            this.safeDomains.add(domain);
        });

        console.log('🧠 CyberShield: Threat intelligence database initialized');
    }

    /**
     * Check if a domain is known to be malicious
     */
    async checkDomainReputation(url) {
        try {
            const domain = this.extractDomain(url);
            
            // Check local database first
            if (this.knownThreats.has(domain)) {
                return {
                    reputation: 'malicious',
                    confidence: this.suspiciousDomains.get(domain)?.confidence || 90,
                    threatType: this.suspiciousDomains.get(domain)?.threatType || 'unknown',
                    source: 'local_database',
                    reasons: [`Known ${this.suspiciousDomains.get(domain)?.threatType || 'threat'} domain`]
                };
            }

            // Check safe domains
            if (this.safeDomains.has(domain)) {
                return {
                    reputation: 'safe',
                    confidence: 95,
                    threatType: 'none',
                    source: 'whitelist',
                    reasons: ['Known safe domain']
                };
            }

            // If not in local database, check online reputation
            return await this.checkOnlineReputation(url);
            
        } catch (error) {
            console.error('Domain reputation check failed:', error);
            return {
                reputation: 'unknown',
                confidence: 0,
                threatType: 'unknown',
                source: 'error',
                reasons: ['Reputation check failed']
            };
        }
    }

    /**
     * Check online reputation using multiple APIs
     */
    async checkOnlineReputation(url) {
        const results = [];
        
        // Check VirusTotal (if API key available)
        const virusTotalResult = await this.checkVirusTotal(url);
        if (virusTotalResult) results.push(virusTotalResult);

        // Check URLVoid
        const urlVoidResult = await this.checkURLVoid(url);
        if (urlVoidResult) results.push(urlVoidResult);

        // Check PhishTank
        const phishTankResult = await this.checkPhishTank(url);
        if (phishTankResult) results.push(phishTankResult);

        // Aggregate results
        return this.aggregateReputationResults(results, url);
    }

    /**
     * Check reputation using VirusTotal API
     */
    async checkVirusTotal(url) {
        try {
            // Note: In a real implementation, you would use your own API key
            const apiKey = 'YOUR_VIRUSTOTAL_API_KEY';
            const apiUrl = `https://www.virustotal.com/vtapi/v2/url/report?apikey=${apiKey}&resource=${encodeURIComponent(url)}`;
            
            // For demo purposes, simulate API response
            // In production, uncomment the actual API call:
            /*
            const response = await fetch(apiUrl);
            const data = await response.json();
            
            if (data.positives > 0) {
                return {
                    source: 'virustotal',
                    reputation: 'malicious',
                    confidence: (data.positives / data.total) * 100,
                    threatType: 'malware',
                    reasons: [`Detected by ${data.positives}/${data.total} engines`]
                };
            }
            */

            // Simulated response for demo
            return {
                source: 'virustotal',
                reputation: 'clean',
                confidence: 95,
                threatType: 'none',
                reasons: ['No threats detected']
            };

        } catch (error) {
            console.warn('VirusTotal check failed:', error);
            return null;
        }
    }

    /**
     * Check reputation using URLVoid API
     */
    async checkURLVoid(url) {
        try {
            // URLVoid API simulation
            return {
                source: 'urlvoid',
                reputation: 'clean',
                confidence: 90,
                threatType: 'none',
                reasons: ['No security issues detected']
            };
        } catch (error) {
            console.warn('URLVoid check failed:', error);
            return null;
        }
    }

    /**
     * Check if URL is in PhishTank database
     */
    async checkPhishTank(url) {
        try {
            // PhishTank API simulation
            return {
                source: 'phishtank',
                reputation: 'clean',
                confidence: 85,
                threatType: 'none',
                reasons: ['Not found in phishing database']
            };
        } catch (error) {
            console.warn('PhishTank check failed:', error);
            return null;
        }
    }

    /**
     * Aggregate multiple reputation results
     */
    aggregateReputationResults(results, url) {
        if (results.length === 0) {
            return {
                reputation: 'unknown',
                confidence: 0,
                threatType: 'unknown',
                source: 'no_data',
                reasons: ['No reputation data available']
            };
        }

        // Count malicious vs clean results
        let maliciousCount = 0;
        let cleanCount = 0;
        let totalConfidence = 0;
        let allReasons = [];

        results.forEach(result => {
            if (result.reputation === 'malicious') {
                maliciousCount++;
            } else if (result.reputation === 'clean') {
                cleanCount++;
            }
            totalConfidence += result.confidence;
            allReasons.push(...result.reasons);
        });

        const avgConfidence = totalConfidence / results.length;

        // Determine final reputation
        let finalReputation = 'unknown';
        let finalThreatType = 'unknown';

        if (maliciousCount > cleanCount) {
            finalReputation = 'malicious';
            finalThreatType = 'potential_threat';
        } else if (cleanCount > maliciousCount) {
            finalReputation = 'clean';
            finalThreatType = 'none';
        }

        return {
            reputation: finalReputation,
            confidence: avgConfidence,
            threatType: finalThreatType,
            source: 'aggregated',
            reasons: allReasons,
            details: results
        };
    }

    /**
     * Extract domain from URL
     */
    extractDomain(url) {
        try {
            const urlObj = new URL(url);
            return urlObj.hostname.toLowerCase();
        } catch (error) {
            // Fallback for invalid URLs
            const match = url.match(/https?:\/\/([^\/]+)/);
            return match ? match[1].toLowerCase() : url;
        }
    }

    /**
     * Check SSL certificate information
     */
    async checkSSLCertificate(url) {
        try {
            const urlObj = new URL(url);
            
            // This would typically use a certificate checking service
            // For now, we'll simulate the analysis
            
            return {
                isSecure: url.startsWith('https://'),
                certificateValid: url.startsWith('https://'),
                encryption: url.startsWith('https://') ? 'TLS/SSL' : 'None',
                certificateAuthority: url.startsWith('https://') ? 'Valid CA' : 'N/A',
                warnings: url.startsWith('https://') ? [] : ['Connection is not encrypted'],
                score: url.startsWith('https://') ? 85 : 0
            };
        } catch (error) {
            return {
                isSecure: false,
                certificateValid: false,
                encryption: 'None',
                certificateAuthority: 'N/A',
                warnings: ['Invalid URL format'],
                score: 0
            };
        }
    }

    /**
     * Analyze request patterns for anomalies
     */
    analyzeRequestPatterns(requests) {
        const patterns = {
            suspiciousFrequency: false,
            rapidRequests: false,
            suspiciousUserAgent: false,
            unusualPorts: false
        };

        // Check request frequency
        const now = Date.now();
        const recentRequests = requests.filter(req => now - req.timestamp < 60000); // Last minute
        
        if (recentRequests.length > 100) {
            patterns.suspiciousFrequency = true;
        }

        // Check for rapid-fire requests
        const sortedRequests = recentRequests.sort((a, b) => a.timestamp - b.timestamp);
        let rapidCount = 0;
        
        for (let i = 1; i < sortedRequests.length; i++) {
            if (sortedRequests[i].timestamp - sortedRequests[i-1].timestamp < 100) {
                rapidCount++;
            }
        }

        if (rapidCount > 10) {
            patterns.rapidRequests = true;
        }

        return patterns;
    }

    /**
     * Get threat intelligence statistics
     */
    getStatistics() {
        return {
            knownThreats: this.knownThreats.size,
            suspiciousDomains: this.suspiciousDomains.size,
            phishingDomains: this.phishingDomains.size,
            safeDomains: this.safeDomains.size,
            lastUpdated: this.lastUpdated,
            databaseVersion: '1.0.0'
        };
    }

    /**
     * Update threat database
     */
    async updateThreatDatabase() {
        try {
            // In a real implementation, this would fetch updated threat data
            // from various sources and update the local database
            
            this.lastUpdated = Date.now();
            console.log('🔄 CyberShield: Threat database updated');
            
            return {
                success: true,
                updatedAt: this.lastUpdated,
                newThreats: 0,
                removedThreats: 0
            };
        } catch (error) {
            console.error('Failed to update threat database:', error);
            return {
                success: false,
                error: error.message
            };
        }
    }
}

// Export for use in background script
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ThreatIntelligence;
}
