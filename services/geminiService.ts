
import { GoogleGenAI } from "@google/genai";
import { AuditReport, AuditSchema, DevOpsPackage, DevOpsSchema, Severity } from "../types";
import { AUDIT_SYSTEM_PROMPT, DEVOPS_SYSTEM_PROMPT } from "../constants";

const getClient = () => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("API Key not found in environment variables");
    }
    return new GoogleGenAI({ apiKey });
};

const calculateSecurityScore = (vulnerabilities: any[]): number => {
    let score = 100;
    let hasCritical = false;
    let hasHigh = false;

    for (const vuln of vulnerabilities) {
        const severity = (vuln.severity as string).toUpperCase();

        switch (severity) {
            case Severity.CRITICAL:
                score -= 30;
                hasCritical = true;
                break;
            case Severity.HIGH:
                score -= 20;
                hasHigh = true;
                break;
            case Severity.MEDIUM:
                score -= 10;
                break;
            case Severity.LOW:
                score -= 5;
                break;
            case Severity.INFO:
                score -= 0;
                break;
        }
    }

    // Apply caps based on severity levels found
    if (hasCritical) {
        score = Math.min(score, 45); // Critical issues imply a failing grade
    } else if (hasHigh) {
        score = Math.min(score, 70); // High severity issues cap at 70
    }

    return Math.max(0, Math.min(100, score));
};

export const auditContract = async (code: string): Promise<AuditReport> => {
    const ai = getClient();
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-preview', // Using Pro for reasoning capability on code
            contents: code,
            config: {
                systemInstruction: AUDIT_SYSTEM_PROMPT,
                responseMimeType: "application/json",
                responseSchema: AuditSchema,
                thinkingConfig: { thinkingBudget: 4096 } // Enable deep thinking for complex audit
            }
        });

        const text = response.text;
        if (!text) throw new Error("No response from AI");

        const data = JSON.parse(text);
        
        // Process vulnerabilities first
        const vulnerabilities = (data.vulnerabilities || []).map((v: any) => ({
            ...v,
            severity: v.severity || Severity.LOW,
            lineNumber: v.lineNumber ?? 0
        }));

        // Calculate deterministic score based on findings
        const calculatedScore = calculateSecurityScore(vulnerabilities);
        
        return {
            securityScore: calculatedScore,
            summary: data.summary ?? "Analysis failed to generate summary.",
            vulnerabilities: vulnerabilities,
            gasOptimizations: data.gasOptimizations || []
        };

    } catch (error) {
        console.error("Audit failed:", error);
        throw error;
    }
};

export const generateDevOpsFiles = async (code: string): Promise<DevOpsPackage> => {
    const ai = getClient();

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-3-pro-preview',
            contents: `Generate the DevOps assets for this code application:\n\n${code}`,
            config: {
                systemInstruction: DEVOPS_SYSTEM_PROMPT,
                responseMimeType: "application/json",
                responseSchema: DevOpsSchema
            }
        });

        const text = response.text;
        if (!text) throw new Error("No response from AI");
        const data = JSON.parse(text);

        return {
            dockerfile: {
                filename: "Dockerfile",
                language: "dockerfile",
                content: data.dockerfileContent,
                description: data.dockerDescription
            },
            testFile: {
                filename: "test/audit.test.js",
                language: "javascript",
                content: data.testFileContent,
                description: data.testDescription
            },
            ciWorkflow: {
                filename: ".github/workflows/ci.yml",
                language: "yaml",
                content: data.ciWorkflowContent,
                description: data.ciDescription || "GitHub Actions workflow for CI/CD."
            }
        };

    } catch (error) {
        console.error("DevOps generation failed:", error);
        throw error;
    }
};
