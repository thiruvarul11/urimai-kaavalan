import { Router, Response } from 'express';
import { authenticateToken, requireRole, AuthenticatedRequest } from '../middleware/auth';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
export const adminRouter = Router();

// System Health & Integration Statuses
adminRouter.get('/system-health', authenticateToken, requireRole(['ADMIN']), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const totalUsers = await prisma.user.count();
    const totalCases = await prisma.case.count();
    const totalLegalSources = await prisma.legalSource.count();
    const totalAuditLogs = await prisma.auditLog.count();

    const integrations = [
      { name: 'e-Courts API Integration', status: 'MOCK', requirement: 'OFFICIAL_AUTHORIZATION_REQUIRED' },
      { name: 'ICJS (Inter-operable Criminal Justice System)', status: 'MOCK', requirement: 'OFFICIAL_AUTHORIZATION_REQUIRED' },
      { name: 'e-Prisons System', status: 'MOCK', requirement: 'OFFICIAL_AUTHORIZATION_REQUIRED' },
      { name: 'NALSA / SLSA Government Portal', status: 'MOCK', requirement: 'OFFICIAL_AUTHORIZATION_REQUIRED' },
      { name: 'Bhashini AI Translation Provider', status: 'MOCK', requirement: 'CONFIGURED' },
      { name: 'Local Statutory Legal Corpus (BNSS/BNS/BSA)', status: 'VERIFIED', requirement: 'PROD_READY' },
    ];

    return res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalCases,
        totalLegalSources,
        totalAuditLogs,
        integrations,
        aiEngine: 'DEMO / EXPLAINABLE_RULE_ENGINE',
        legalRulesVersion: 'BNSS_2023_v1.4',
        modelRegistryVersion: 'URIMAI_LEGAL_RAG_v2.1',
      },
    });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// Audit Logs Search
adminRouter.get('/audit-logs', authenticateToken, requireRole(['ADMIN']), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const logs = await prisma.auditLog.findMany({
      include: { user: true },
      orderBy: { createdAt: 'desc' },
      take: 50,
    });

    return res.status(200).json({ success: true, data: logs });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// Legal Rule Versions List
adminRouter.get('/legal-rule-versions', authenticateToken, requireRole(['ADMIN', 'LEGAL_REVIEWER']), async (req: AuthenticatedRequest, res: Response) => {
  try {
    const rules = await prisma.legalRule.findMany({
      include: { versions: true, sourceLegalProvision: true },
    });

    return res.status(200).json({ success: true, data: rules });
  } catch (err: unknown) {
    const errorMsg = err instanceof Error ? err.message : 'Unknown error';
    return res.status(500).json({ success: false, error: { code: 'SERVER_ERROR', message: errorMsg } });
  }
});

// AI & ML Model Registry List
adminRouter.get('/models', authenticateToken, requireRole(['ADMIN', 'LEGAL_REVIEWER', 'JUDICIAL_RESEARCH']), async (_req: AuthenticatedRequest, res: Response) => {
  const models = [
    {
      modelId: 'URIMAI_LEGAL_RAG_v2.1',
      name: 'Legal Grounded RAG Embedding & Citation Reasoner',
      type: 'RAG_EMBEDDING_REASONER',
      status: 'PROD_READY',
      trainingData: '1,060 Gazette Provisions (BNSS, BNS, BSA 2023)',
      evalDate: '2026-08-15',
      approvalStatus: 'HUMAN_REVIEW_REQUIRED',
    },
    {
      modelId: 'model-bnss-479-rf-demo',
      name: 'Research Bail Procedural Risk Indicator',
      type: 'RESEARCH_ML_RISK_INDICATOR',
      status: 'EXPERIMENTAL_DEMO_ONLY',
      trainingData: 'Synthetic Demonstration Dataset (Non-Judicial)',
      evalDate: '2026-08-16',
      approvalStatus: 'EXPERIMENTAL',
    },
    {
      modelId: 'model-duration-anomaly-rf',
      name: 'Case Custody Duration Anomaly Detector',
      type: 'CASE_DURATION_ANOMALY_DETECTOR',
      status: 'EXPERIMENTAL_DEMO_ONLY',
      trainingData: 'Synthetic Administrative Baseline Dataset',
      evalDate: '2026-08-16',
      approvalStatus: 'EXPERIMENTAL',
    },
    {
      modelId: 'OCR_LOCAL_PROVIDER_v1.0',
      name: 'OCR Document Intelligence & Entity Extractor',
      type: 'DOCUMENT_INTELLIGENCE_OCR',
      status: 'DEMO_ONLY',
      trainingData: 'Local Regex & Pattern Heuristic Extractor',
      evalDate: '2026-08-15',
      approvalStatus: 'HUMAN_CONFIRMATION_REQUIRED',
    },
    {
      modelId: 'VOICE_BROWSER_ASR_v1.0',
      name: 'Voice Speech Recognition & Synthesis Provider',
      type: 'SPEECH_RECOGNITION_PROVIDER',
      status: 'DEMO_ONLY',
      trainingData: 'Web Speech API & Multilingual Local Transcriber',
      evalDate: '2026-08-15',
      approvalStatus: 'DEMO_READY',
    },
  ];

  return res.status(200).json({ success: true, data: models });
});

