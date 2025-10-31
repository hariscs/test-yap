/**
 * Dummy Data Service
 *
 * Provides realistic dummy responses for testing UI/UX without calling the actual Claude API.
 * Enable/disable using NEXT_PUBLIC_DUMMY_MODE environment variable.
 */

import { PDFCacheData, QnAPair } from './types/cache';

/**
 * Generate dummy PDF analysis data
 * Simulates what Claude would return from analyzePDFWithHaiku
 */
export function generateDummyAnalysis(fileName: string, fileSize: number): PDFCacheData {
  return {
    pdfSessionId: '', // Will be set by caller
    fileName,
    fileSize,
    uploadTimestamp: Date.now(),
    summary: 'This is a comprehensive document covering key topics including methodology, findings, and recommendations. It provides detailed insights into the subject matter with supporting data and analysis.',
    detailedAnalysis: `This document presents a thorough examination of its core subject matter. The first section establishes the foundational context and outlines the primary objectives. Key stakeholders and their roles are clearly identified.

The middle section delves into the main content, providing detailed analysis supported by data points and real-world examples. Critical findings are highlighted with emphasis on their practical implications.

The concluding section synthesizes the information presented and offers actionable recommendations. Implementation strategies are outlined with clear timelines and success metrics. Overall, the document serves as a valuable resource for understanding the topic comprehensively.`,
    keyPoints: [
      'Comprehensive overview of the main subject with clear objectives',
      'Data-driven analysis with supporting evidence and examples',
      'Identification of key stakeholders and their responsibilities',
      'Practical recommendations with actionable implementation steps',
      'Clear timeline and success metrics for proposed strategies',
      'Risk assessment and mitigation approaches included',
      'Cost-benefit analysis provided for major initiatives',
    ],
    references: generateDummyReferences(),
    qnaSet: [
      {
        question: 'What is the main purpose of this document?',
        answer: 'The document provides a comprehensive analysis of the subject matter, outlining key findings, methodologies, and actionable recommendations for stakeholders.',
      },
      {
        question: 'Who are the primary stakeholders mentioned?',
        answer: 'The document identifies several key stakeholders including decision-makers, implementation teams, and end-users who will be affected by the proposed changes.',
      },
      {
        question: 'What are the key findings?',
        answer: 'The analysis reveals significant insights supported by data, highlighting areas of improvement and opportunities for optimization in current processes.',
      },
      {
        question: 'What recommendations are provided?',
        answer: 'The document offers several actionable recommendations with clear implementation steps, timelines, and success metrics to guide the execution process.',
      },
      {
        question: 'What is the timeline for implementation?',
        answer: 'The proposed timeline spans multiple phases, with short-term quick wins and long-term strategic initiatives clearly outlined in the roadmap.',
      },
      {
        question: 'Are there any risks identified?',
        answer: 'Yes, the document includes a thorough risk assessment covering potential challenges and provides mitigation strategies for each identified risk.',
      },
      {
        question: 'What is the expected budget or cost?',
        answer: 'A detailed cost-benefit analysis is provided, outlining expected investments required and the projected return on investment over time.',
      },
      {
        question: 'How will success be measured?',
        answer: 'Success metrics include specific KPIs and measurable outcomes that will be tracked regularly to ensure the initiatives achieve their intended goals.',
      },
      {
        question: 'What are the next steps?',
        answer: 'The next steps include stakeholder alignment, resource allocation, and initiating the first phase of implementation as outlined in the action plan.',
      },
      {
        question: 'Are there any dependencies mentioned?',
        answer: 'The document highlights critical dependencies between different phases and identifies prerequisite conditions that must be met for successful execution.',
      },
    ],
  };
}

export interface DummyReference {
  type: 'url' | 'image';
  url: string;
  title: string;
  description?: string;
}

/**
 * Generate dummy chat response with references
 * Simulates what Claude would return from getChatResponseWithHaiku
 */
export function generateDummyChatResponse(question: string): string {
  const questionLower = question.toLowerCase();

  // Try to match question patterns and provide contextual responses
  if (questionLower.includes('summary') || questionLower.includes('summarize')) {
    return 'The document provides a comprehensive overview of its subject matter, covering key objectives, detailed analysis with supporting data, and actionable recommendations for implementation.';
  }

  if (questionLower.includes('main point') || questionLower.includes('key point')) {
    return 'The main points include: establishing clear objectives, providing data-driven analysis, identifying stakeholders, offering practical recommendations, and outlining implementation timelines with success metrics.';
  }

  if (questionLower.includes('recommend') || questionLower.includes('suggest')) {
    return 'The document recommends a phased implementation approach with clear action items, stakeholder alignment, resource allocation, and regular progress tracking using defined KPIs.';
  }

  if (questionLower.includes('cost') || questionLower.includes('budget') || questionLower.includes('price')) {
    return 'A detailed cost-benefit analysis is included, outlining the required investments and projected ROI. Specific budget figures are broken down by phase and category.';
  }

  if (questionLower.includes('risk') || questionLower.includes('challenge')) {
    return 'Several risks are identified including resource constraints, stakeholder resistance, and technical dependencies. Mitigation strategies are provided for each risk factor.';
  }

  if (questionLower.includes('timeline') || questionLower.includes('schedule') || questionLower.includes('when')) {
    return 'The implementation timeline is divided into multiple phases spanning short-term quick wins and long-term strategic initiatives, with specific milestones and deadlines outlined.';
  }

  if (questionLower.includes('who') || questionLower.includes('stakeholder')) {
    return 'Key stakeholders include decision-makers responsible for approvals, implementation teams handling execution, and end-users who will be impacted by the changes.';
  }

  if (questionLower.includes('how') || questionLower.includes('process') || questionLower.includes('implement')) {
    return 'The implementation process follows a structured approach: initial stakeholder alignment, detailed planning, phased execution, regular monitoring, and continuous optimization based on feedback.';
  }

  if (questionLower.includes('benefit') || questionLower.includes('advantage') || questionLower.includes('value')) {
    return 'The primary benefits include improved efficiency, cost savings, enhanced stakeholder satisfaction, and measurable outcomes that align with strategic objectives.';
  }

  if (questionLower.includes('data') || questionLower.includes('metric') || questionLower.includes('measure')) {
    return 'Success will be measured using specific KPIs including efficiency gains, cost reductions, user adoption rates, and overall ROI. Regular reporting intervals are established for tracking progress.';
  }

  // Default response for questions that don't match patterns
  return 'Based on the document content, this relates to the key themes of analysis, recommendations, and implementation strategies discussed throughout. The document provides comprehensive coverage of this topic with supporting details and actionable insights.';
}

/**
 * Generate sample references for dummy responses
 */
export function generateDummyReferences(): DummyReference[] {
  return [
    {
      type: 'url',
      url: 'https://example.com/research-paper',
      title: 'Research Paper: Implementation Strategies',
      description: 'Comprehensive guide on best practices for phased implementation and stakeholder management in complex projects.'
    },
    {
      type: 'url',
      url: 'https://example.com/case-study',
      title: 'Case Study: Similar Implementation',
      description: 'Real-world example of successful implementation with measurable ROI and lessons learned from the process.'
    },
    {
      type: 'image',
      url: 'https://via.placeholder.com/400x300/8B5CF6/FFFFFF?text=Project+Timeline',
      title: 'Project Timeline Visualization',
      description: 'Visual representation of the implementation phases and key milestones across the project lifecycle.'
    }
  ];
}

/**
 * Simulate API delay for realistic UX
 * Returns a promise that resolves after a random delay
 */
export function simulateApiDelay(minMs: number = 800, maxMs: number = 1500): Promise<void> {
  const delay = Math.floor(Math.random() * (maxMs - minMs + 1)) + minMs;
  return new Promise(resolve => setTimeout(resolve, delay));
}

/**
 * Check if dummy mode is enabled
 */
export function isDummyModeEnabled(): boolean {
  return process.env.NEXT_PUBLIC_DUMMY_MODE === 'true';
}
