/**
 * CyberShield Content Filter
 * Advanced content-based security scanning and filtering
 */

class ContentFilter {
    constructor() {
        this.blockedContent = [];
        this.filteredRequests = 0;
        this.scanResults = new Map();
        this.maliciousPatterns = new Map();
        this.safeContentTypes = new Set();
        
        // Initialize malicious patterns database
        this.initializeMaliciousPatterns();
        
        // Initialize safe content types
        this.initializeSafeContentTypes();
    }

    /**
     * Initialize malicious content patterns
     */
    initializeMaliciousPatterns() {
        // JavaScript malware patterns
        this.maliciousPatterns.set('javascript', [
            {
                pattern: /eval\s*\(/gi,
                threatType: 'code_injection',
                severity: 'high',
                description: 'Use of eval() function'
            },
            {
                pattern: /Function\s*\(/gi,
                threatType: 'code_injection',
                severity: 'high',
                description: 'Dynamic function creation'
            },
            {
                pattern: /document\.write\s*\(/gi,
                threatType: 'script_injection',
                severity: 'medium',
                description: 'Potential script injection'
            },
            {
                pattern: /innerHTML\s*=/gi,
                threatType: 'dom_manipulation',
                severity: 'medium',
                description: 'DOM manipulation detected'
            },
            {
                pattern: /XMLHttpRequest|fetch\s*\(/gi,
                threatType: 'data_exfiltration',
                severity: 'high',
                description: 'Network request detected'
            },
            {
                pattern: /localStorage|sessionStorage/gi,
                threatType: 'data_stealing',
                severity: 'medium',
                description: 'Browser storage access'
            },
            {
                pattern: /crypto\.getRandomValues|SubtleCrypto/gi,
                threatType: 'cryptography_abuse',
                severity: 'medium',
                description: 'Cryptographic operations'
            },
            {
                pattern: /WebAssembly|atob\s*\(|btoa\s*\(/gi,
                threatType: 'obfuscation',
                severity: 'high',
                description: 'Code obfuscation detected'
            }
        ]);

        // HTML malicious patterns
        this.maliciousPatterns.set('html', [
            {
                pattern: /<script[^>]*>.*?<\/script>/gi,
                threatType: 'script_injection',
                severity: 'high',
                description: 'Embedded script tag'
            },
            {
                pattern: /javascript:/gi,
                threatType: 'protocol_abuse',
                severity: 'high',
                description: 'JavaScript protocol usage'
            },
            {
                pattern: /on\w+\s*=/gi,
                threatType: 'event_injection',
                severity: 'medium',
                description: 'Inline event handlers'
            },
            {
                pattern: /<iframe[^>]*src\s*=\s*["'][^"']*["']/gi,
                threatType: 'iframe_injection',
                severity: 'medium',
                description: 'Suspicious iframe detected'
            },
            {
                pattern: /<object[^>]*data\s*=\s*["'][^"']*["']/gi,
                threatType: 'object_injection',
                severity: 'high',
                description: 'Embedded object detected'
            },
            {
                pattern: /<embed[^>]*src\s*=\s*["'][^"']*["']/gi,
                threatType: 'embed_injection',
                severity: 'high',
                description: 'Embedded content detected'
            }
        ]);

        // CSS malicious patterns
        this.maliciousPatterns.set('css', [
            {
                pattern: /expression\s*\(/gi,
                threatType: 'css_injection',
                severity: 'high',
                description: 'CSS expression() usage'
            },
            {
                pattern: /@import\s+url\s*\(/gi,
                threatType: 'resource_injection',
                severity: 'medium',
                description: 'External resource import'
            },
            {
                pattern: /behavior\s*:/gi,
                threatType: 'behavior_injection',
                severity: 'high',
                description: 'CSS behavior property'
            }
        ]);

        console.log('🔍 CyberShield: Content filter patterns initialized');
    }

    /**
     * Initialize safe content types
     */
    initializeSafeContentTypes() {
        const safeTypes = [
            'text/plain',
            'text/html; charset=utf-8',
            'text/css',
            'application/javascript',
            'application/json',
            'application/xml',
            'image/jpeg',
            'image/png',
            'image/gif',
            'image/svg+xml',
            'application/pdf',
            'text/markdown'
        ];

        safeTypes.forEach(type => {
            this.safeContentTypes.add(type);
        });
    }

    /**
     * Scan content for threats
     */
    async scanContent(content, contentType, url) {
        try {
            const scanId = `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
            const startTime = Date.now();
            
            const scanResult = {
                id: scanId,
                url: url,
                contentType: contentType,
                scanStartTime: startTime,
                threats: [],
                scanTime: 0,
                blocked: false,
                clean: true
            };

            // Skip if no content
            if (!content || content.length === 0) {
                scanResult.clean = true;
                scanResult.scanTime = Date.now() - startTime;
                this.scanResults.set(scanId, scanResult);
                return scanResult;
            }

            // Check content type safety
            if (!this.isContentTypeSafe(contentType)) {
                scanResult.threats.push({
                    type: 'unsafe_content_type',
                    severity: 'medium',
                    description: `Potentially unsafe content type: ${contentType}`,
                    pattern: null
                });
                scanResult.clean = false;
            }

            // Determine content type for pattern matching
            const contentTypeKey = this.getContentTypeKey(contentType);
            
            if (this.maliciousPatterns.has(contentTypeKey)) {
                const patterns = this.maliciousPatterns.get(contentTypeKey);
                
                for (const pattern of patterns) {
                    const matches = content.match(pattern.pattern);
                    
                    if (matches) {
                        const threat = {
                            type: pattern.threatType,
                            severity: pattern.severity,
                            description: pattern.description,
                            pattern: pattern.pattern.source,
                            matches: matches.length,
                            examples: matches.slice(0, 3) // First 3 matches
                        };
                        
                        scanResult.threats.push(threat);
                        scanResult.clean = false;
                        
                        // Log the threat
                        console.warn(`🚨 CyberShield: ${pattern.threatType} detected in ${url}`);
                        console.warn(`   Pattern: ${pattern.description}`);
                        console.warn(`   Matches: ${matches.length}`);
                    }
                }
            }

            // Additional checks for large content
            if (content.length > 1000000) { // 1MB
                scanResult.threats.push({
                    type: 'large_content',
                    severity: 'low',
                    description: 'Large content file detected',
                    pattern: null
                });
            }

            // Check for obfuscated content
            const obfuscationScore = this.calculateObfuscationScore(content);
            if (obfuscationScore > 0.8) {
                scanResult.threats.push({
                    type: 'obfuscation',
                    severity: 'medium',
                    description: 'Highly obfuscated content detected',
                    pattern: null
                });
                scanResult.clean = false;
            }

            scanResult.scanTime = Date.now() - startTime;
            this.scanResults.set(scanId, scanResult);

            // Track statistics
            if (!scanResult.clean) {
                this.filteredRequests++;
                this.blockedContent.push({
                    url: url,
                    contentType: contentType,
                    threats: scanResult.threats.length,
                    timestamp: Date.now()
                });
            }

            // Clean old scan results (keep last 1000)
            if (this.scanResults.size > 1000) {
                const keys = Array.from(this.scanResults.keys());
                keys.slice(0, keys.length - 1000).forEach(key => {
                    this.scanResults.delete(key);
                });
            }

            return scanResult;

        } catch (error) {
            console.error('Content scanning failed:', error);
            return {
                id: `error-${Date.now()}`,
                url: url,
                contentType: contentType,
                threats: [{
                    type: 'scan_error',
                    severity: 'low',
                    description: 'Content scan failed',
                    error: error.message
                }],
                scanTime: 0,
                blocked: false,
                clean: false
            };
        }
    }

    /**
     * Check if content type is safe
     */
    isContentTypeSafe(contentType) {
        if (!contentType) return false;
        
        // Normalize content type
        const normalizedType = contentType.toLowerCase().split(';')[0].trim();
        
        // Check against safe types
        return this.safeContentTypes.has(normalizedType);
    }

    /**
     * Get content type key for pattern matching
     */
    getContentTypeKey(contentType) {
        if (!contentType) return 'unknown';
        
        const type = contentType.toLowerCase();
        
        if (type.includes('javascript') || type.includes('js')) {
            return 'javascript';
        } else if (type.includes('html')) {
            return 'html';
        } else if (type.includes('css')) {
            return 'css';
        }
        
        return 'unknown';
    }

    /**
     * Calculate obfuscation score
     */
    calculateObfuscationScore(content) {
        if (!content || content.length === 0) return 0;
        
        let score = 0;
        
        // Check for base64 encoding
        const base64Matches = content.match(/[A-Za-z0-9+/]{50,}={0,2}/g);
        if (base64Matches) {
            score += base64Matches.length * 0.1;
        }
        
        // Check for hex encoding
        const hexMatches = content.match(/[0-9a-fA-F]{40,}/g);
        if (hexMatches) {
            score += hexMatches.length * 0.1;
        }
        
        // Check for excessive encoding
        const encodedMatches = content.match(/%[0-9a-fA-F]{2}/g);
        if (encodedMatches && encodedMatches.length > 10) {
            score += 0.2;
        }
        
        // Check for suspicious character distribution
        const suspiciousChars = content.match(/[^\w\s\.\,\!\?\-\(\)\[\]\{\}\/\\\|\;\:\'\"\*\+\=\<\>\@\#\$\%\^\&\~`]/g);
        if (suspiciousChars && suspiciousChars.length / content.length > 0.1) {
            score += 0.3;
        }
        
        return Math.min(score, 1.0);
    }

    /**
     * Filter HTML content
     */
    filterHTMLContent(html, url) {
        try {
            // Create a temporary DOM to analyze
            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');
            
            const threats = [];
            
            // Check for dangerous elements
            const dangerousTags = ['script', 'object', 'embed', 'iframe', 'applet', 'frame'];
            
            dangerousTags.forEach(tag => {
                const elements = doc.querySelectorAll(tag);
                elements.forEach(el => {
                    threats.push({
                        type: 'dangerous_element',
                        severity: 'high',
                        description: `Dangerous HTML element: ${tag}`,
                        element: tag,
                        attributes: Array.from(el.attributes).map(attr => `${attr.name}="${attr.value}"`)
                    });
                });
            });
            
            // Check for inline event handlers
            const elementsWithEvents = doc.querySelectorAll('*');
            elementsWithEvents.forEach(el => {
                Array.from(el.attributes).forEach(attr => {
                    if (attr.name.startsWith('on')) {
                        threats.push({
                            type: 'event_handler',
                            severity: 'medium',
                            description: `Inline event handler: ${attr.name}`,
                            element: el.tagName,
                            handler: attr.name,
                            code: attr.value.substring(0, 100)
                        });
                    }
                });
            });
            
            // Remove dangerous elements if threats found
            if (threats.length > 0) {
                threats.forEach(threat => {
                    if (threat.type === 'dangerous_element') {
                        const elements = doc.querySelectorAll(threat.element);
                        elements.forEach(el => el.remove());
                    }
                });
                
                return {
                    filtered: true,
                    threats: threats,
                    cleanHTML: doc.documentElement.outerHTML
                };
            }
            
            return {
                filtered: false,
                threats: [],
                cleanHTML: html
            };
            
        } catch (error) {
            console.error('HTML filtering failed:', error);
            return {
                filtered: false,
                threats: [{
                    type: 'filter_error',
                    severity: 'low',
                    description: 'HTML filtering failed',
                    error: error.message
                }],
                cleanHTML: html
            };
        }
    }

    /**
     * Filter JavaScript content
     */
    filterJavaScriptContent(js, url) {
        try {
            const threats = [];
            const patterns = this.maliciousPatterns.get('javascript') || [];
            
            patterns.forEach(pattern => {
                const matches = js.match(pattern.pattern);
                if (matches) {
                    threats.push({
                        type: pattern.threatType,
                        severity: pattern.severity,
                        description: pattern.description,
                        matches: matches.length,
                        examples: matches.slice(0, 2)
                    });
                }
            });
            
            // If high-risk threats found, we could sanitize or block
            const highRiskThreats = threats.filter(t => t.severity === 'high');
            
            if (highRiskThreats.length > 0) {
                return {
                    filtered: true,
                    threats: threats,
                    action: 'blocked',
                    reason: 'High-risk JavaScript patterns detected'
                };
            }
            
            return {
                filtered: false,
                threats: threats,
                action: 'allowed',
                cleanJS: js
            };
            
        } catch (error) {
            console.error('JavaScript filtering failed:', error);
            return {
                filtered: false,
                threats: [{
                    type: 'filter_error',
                    severity: 'low',
                    description: 'JavaScript filtering failed',
                    error: error.message
                }],
                cleanJS: js
            };
        }
    }

    /**
     * Get content filter statistics
     */
    getStatistics() {
        return {
            totalScans: this.scanResults.size,
            filteredRequests: this.filteredRequests,
            blockedContent: this.blockedContent.length,
            maliciousPatterns: Array.from(this.maliciousPatterns.keys()),
            safeContentTypes: this.safeContentTypes.size,
            recentBlocks: this.blockedContent.slice(-10),
            threatTypes: this.getThreatTypeStats()
        };
    }

    /**
     * Get threat type statistics
     */
    getThreatTypeStats() {
        const stats = {};
        
        for (const [scanId, result] of this.scanResults) {
            result.threats.forEach(threat => {
                if (!stats[threat.type]) {
                    stats[threat.type] = {
                        count: 0,
                        severity: {}
                    };
                }
                
                stats[threat.type].count++;
                
                if (!stats[threat.type].severity[threat.severity]) {
                    stats[threat.type].severity[threat.severity] = 0;
                }
                stats[threat.type].severity[threat.severity]++;
            });
        }
        
        return stats;
    }

    /**
     * Get recent scan results
     */
    getRecentScans(limit = 20) {
        return Array.from(this.scanResults.values())
            .sort((a, b) => b.scanStartTime - a.scanStartTime)
            .slice(0, limit);
    }

    /**
     * Clear scan history
     */
    clearHistory() {
        this.scanResults.clear();
        this.blockedContent = [];
        this.filteredRequests = 0;
        
        console.log('🧹 CyberShield: Content filter history cleared');
    }
}

// Export for use in background script
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ContentFilter;
}
