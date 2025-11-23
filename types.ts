import { Type } from "@google/genai";

export enum Severity {
  CRITICAL = 'CRITICAL',
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW',
  INFO = 'INFO'
}

export interface Vulnerability {
  title: string;
  description: string;
  severity: Severity;
  lineNumber: number;
  recommendation: string;
}

export interface AuditReport {
  securityScore: number; // 0-100
  summary: string;
  vulnerabilities: Vulnerability[];
  gasOptimizations: string[];
}

export interface GeneratedAsset {
  filename: string;
  language: string;
  content: string;
  description: string;
}

export interface DevOpsPackage {
  dockerfile: GeneratedAsset;
  testFile: GeneratedAsset;
}

// Schema for structured output from Gemini
export const AuditSchema = {
  type: Type.OBJECT,
  properties: {
    securityScore: { type: Type.INTEGER, description: "A score from 0 to 100, where 100 is perfectly secure." },
    summary: { type: Type.STRING, description: "A specialized executive summary of the security posture." },
    vulnerabilities: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          severity: { type: Type.STRING, enum: ["CRITICAL", "HIGH", "MEDIUM", "LOW", "INFO"] },
          lineNumber: { type: Type.INTEGER, description: "The line number where the vulnerability is located." },
          recommendation: { type: Type.STRING },
        },
        required: ["title", "description", "severity", "lineNumber", "recommendation"]
      }
    },
    gasOptimizations: {
      type: Type.ARRAY,
      items: { type: Type.STRING }
    }
  },
  required: ["securityScore", "summary", "vulnerabilities"]
};

export const DevOpsSchema = {
  type: Type.OBJECT,
  properties: {
    dockerfileContent: { type: Type.STRING, description: "The complete content of the Dockerfile." },
    testFileContent: { type: Type.STRING, description: "The complete content of the Jest test file." },
    dockerDescription: { type: Type.STRING, description: "Explanation of the Docker setup." },
    testDescription: { type: Type.STRING, description: "Explanation of the test strategy." }
  },
  required: ["dockerfileContent", "testFileContent"]
};