import { PrismaClient } from '@prisma/client';
import { UserRole } from '@urimai-kaavalan/types';

const prisma = new PrismaClient();

export class CaseService {
  static async getCasesForUser(userId: string, role: UserRole) {
    if (role === 'ADMIN' || role === 'DLSA' || role === 'LEGAL_REVIEWER') {
      return prisma.case.findMany({
        include: {
          court: true,
          policeStation: true,
          assignments: { include: { user: true } },
          parties: true,
        },
        orderBy: { updatedAt: 'desc' },
      });
    }

    if (role === 'ADVOCATE' || role === 'PLV') {
      return prisma.case.findMany({
        where: {
          assignments: {
            some: { userId },
          },
        },
        include: {
          court: true,
          policeStation: true,
          assignments: { include: { user: true } },
          parties: true,
        },
        orderBy: { updatedAt: 'desc' },
      });
    }

    if (role === 'FAMILY') {
      return prisma.case.findMany({
        where: {
          assignments: {
            some: { userId },
          },
        },
        include: {
          court: true,
          policeStation: true,
          events: { orderBy: { eventDate: 'desc' } },
          assignments: { include: { user: true } },
          documents: true,
        },
        orderBy: { updatedAt: 'desc' },
      });
    }

    return prisma.case.findMany({
      take: 20,
      include: { court: true, policeStation: true },
      orderBy: { updatedAt: 'desc' },
    });
  }

  static async getCaseById(caseId: string, userId: string, role: UserRole) {
    const caseData = await prisma.case.findUnique({
      where: { id: caseId },
      include: {
        court: true,
        policeStation: true,
        parties: { include: { prisoner: true } },
        familyMembers: true,
        assignments: { include: { user: true } },
        events: { orderBy: { eventDate: 'desc' } },
        documents: { include: { versions: true } },
      },
    });

    if (!caseData) return null;

    if (role === 'FAMILY' || role === 'ADVOCATE' || role === 'PLV') {
      const isAssigned = caseData.assignments.some((a) => a.userId === userId);
      if (!isAssigned) {
        throw new Error('FORBIDDEN_IDOR');
      }
    }

    return caseData;
  }

  static async addCaseEvent(params: {
    caseId: string;
    eventType: string;
    description: string;
    eventDate: Date;
    location?: string;
  }) {
    return prisma.caseEvent.create({
      data: {
        caseId: params.caseId,
        eventType: params.eventType,
        description: params.description,
        eventDate: params.eventDate,
        location: params.location,
      },
    });
  }

  static async assignUserToCase(caseId: string, userId: string, roleAssigned: UserRole) {
    const existing = await prisma.caseAssignment.findFirst({
      where: { caseId, userId },
    });

    if (!existing) {
      await prisma.caseAssignment.create({
        data: { caseId, userId, roleAssigned },
      });
    }

    if (roleAssigned === 'ADVOCATE') {
      await prisma.case.update({
        where: { id: caseId },
        data: { status: 'BAIL_APPLIED' },
      });
    }

    return { success: true };
  }
}
