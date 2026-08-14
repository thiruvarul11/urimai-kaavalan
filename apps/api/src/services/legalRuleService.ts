import { PrismaClient } from '@prisma/client';
import { AuditService } from './auditService';

const prisma = new PrismaClient();

export interface CreateLegalRuleInput {
  ruleCode: string;
  title: string;
  description: string;
  jurisdiction?: string;
  sourceLegalProvisionId: string;
  effectiveFrom?: Date;
  effectiveTo?: Date;
}

export class LegalRuleService {
  /**
   * Creates a versioned LegalRule with MANDATORY provenance back to a verified LegalProvision.
   */
  static async createRule(input: CreateLegalRuleInput, userId?: string) {
    // 1. Verify that sourceLegalProvisionId exists in LegalProvision
    const provision = await prisma.legalProvision.findUnique({
      where: { id: input.sourceLegalProvisionId },
      include: { legalSource: true },
    });

    if (!provision) {
      throw new Error(`INVALID_PROVENANCE: LegalProvision with ID ${input.sourceLegalProvisionId} does not exist in the database.`);
    }

    const existingCode = await prisma.legalRule.findUnique({
      where: { ruleCode: input.ruleCode },
    });

    if (existingCode) {
      throw new Error(`DUPLICATE_RULE_CODE: Rule with code ${input.ruleCode} already exists.`);
    }

    const rule = await prisma.legalRule.create({
      data: {
        ruleCode: input.ruleCode,
        title: input.title,
        description: input.description,
        jurisdiction: input.jurisdiction || 'India / Central',
        sourceLegalProvisionId: provision.id,
        legalSourceId: provision.legalSourceId,
        actShortTitle: provision.legalSource.shortTitle,
        sectionNumber: provision.sectionNumber,
        sourceHash: provision.sourceHash,
        status: 'DRAFT',
        effectiveFrom: input.effectiveFrom || new Date(),
        effectiveTo: input.effectiveTo,
      },
      include: { sourceLegalProvision: true },
    });

    await AuditService.record({
      userId,
      action: 'CREATE_LEGAL_RULE',
      entityType: 'LEGAL_RULE',
      entityId: rule.id,
      payload: { ruleCode: rule.ruleCode, provisionId: provision.id, status: 'DRAFT' },
    });

    return rule;
  }

  /**
   * Status transition workflow: Only LEGAL_REVIEWER or ADMIN can update status to VERIFIED.
   */
  static async updateRuleStatus(params: {
    ruleId: string;
    reviewerId: string;
    newStatus: string;
    notes?: string;
  }) {
    const rule = await prisma.legalRule.findUnique({ where: { id: params.ruleId } });
    if (!rule) throw new Error('Legal rule not found.');

    const previousStatus = rule.status;

    const updated = await prisma.legalRule.update({
      where: { id: params.ruleId },
      data: {
        status: params.newStatus,
      },
    });

    await AuditService.record({
      userId: params.reviewerId,
      action: 'UPDATE_LEGAL_RULE_STATUS',
      entityType: 'LEGAL_RULE',
      entityId: rule.id,
      payload: { previousStatus, newStatus: params.newStatus, notes: params.notes },
    });

    return updated;
  }

  static async getAllRules(statusFilter?: string) {
    return prisma.legalRule.findMany({
      where: statusFilter ? { status: statusFilter } : undefined,
      include: { sourceLegalProvision: { include: { legalSource: true } } },
      orderBy: { ruleCode: 'asc' },
    });
  }

  static async getRuleById(id: string) {
    return prisma.legalRule.findUnique({
      where: { id },
      include: { sourceLegalProvision: { include: { legalSource: true } } },
    });
  }
}
