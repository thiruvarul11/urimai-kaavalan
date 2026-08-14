import { PrismaClient } from '@prisma/client';
import { AuditService } from './auditService';

const prisma = new PrismaClient();

export interface CreateProceduralRuleInput {
  ruleCode: string;
  category: string;
  title: string;
  description: string;
  sourceStatus?: 'VERIFIED_SOURCE' | 'SOURCE_REQUIRED';
  roleBoundary?: string;
  deadlineDays?: number;
}

export class ProceduralRuleService {
  static async createRule(input: CreateProceduralRuleInput, userId?: string) {
    const existing = await prisma.proceduralRule.findUnique({
      where: { ruleCode: input.ruleCode },
    });

    if (existing) {
      throw new Error(`DUPLICATE_PROCEDURAL_RULE_CODE: Rule with code ${input.ruleCode} already exists.`);
    }

    const rule = await prisma.proceduralRule.create({
      data: {
        ruleCode: input.ruleCode,
        category: input.category,
        title: input.title,
        description: input.description,
        sourceStatus: input.sourceStatus || 'VERIFIED_SOURCE',
        roleBoundary: input.roleBoundary || 'ADVOCATE',
        deadlineDays: input.deadlineDays,
      },
    });

    await AuditService.record({
      userId,
      action: 'CREATE_PROCEDURAL_RULE',
      entityType: 'PROCEDURAL_RULE',
      entityId: rule.id,
      payload: { ruleCode: rule.ruleCode, category: rule.category },
    });

    return rule;
  }

  static async getRulesByRole(roleBoundary: string) {
    return prisma.proceduralRule.findMany({
      where: { roleBoundary },
      orderBy: { ruleCode: 'asc' },
    });
  }

  static async getAllRules() {
    return prisma.proceduralRule.findMany({
      orderBy: { ruleCode: 'asc' },
    });
  }

  static async getRuleById(id: string) {
    return prisma.proceduralRule.findUnique({ where: { id } });
  }
}
