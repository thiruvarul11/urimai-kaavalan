import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import path from 'path';
import { LegalSourceService } from '../apps/api/src/services/legalSourceService';
import { LegalProvisionService } from '../apps/api/src/services/legalProvisionService';
import { LegalRuleService } from '../apps/api/src/services/legalRuleService';
import { ProceduralRuleService } from '../apps/api/src/services/proceduralRuleService';

const prisma = new PrismaClient();

async function main() {
  console.log('Seed: Starting synthetic demo data seeding for Urimai Kavalan...');

  // Clean existing tables safely in reverse dependency order
  await prisma.rAGPromptLog.deleteMany();
  await prisma.rAGPetitionDraft.deleteMany();
  await prisma.legalEmbeddingChunk.deleteMany();
  await prisma.humanOverrideLog.deleteMany();
  await prisma.decisionSupportRecord.deleteMany();
  await prisma.proceduralRule.deleteMany();
  await prisma.legalRuleVersion.deleteMany();
  await prisma.legalRule.deleteMany();
  await prisma.legalCitationValidation.deleteMany();
  await prisma.humanLegalReview.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.documentVersion.deleteMany();
  await prisma.document.deleteMany();
  await prisma.caseEvent.deleteMany();
  await prisma.caseAssignment.deleteMany();
  await prisma.caseFamilyMember.deleteMany();
  await prisma.caseParty.deleteMany();
  await prisma.case.deleteMany();
  await prisma.prisoner.deleteMany();
  await prisma.lawyer.deleteMany();
  await prisma.pLV.deleteMany();
  await prisma.dLSA.deleteMany();
  await prisma.prison.deleteMany();
  await prisma.policeStation.deleteMany();
  await prisma.court.deleteMany();
  await prisma.institution.deleteMany();
  await prisma.district.deleteMany();
  await prisma.userRole.deleteMany();
  await prisma.legalSourceVerification.deleteMany();
  await prisma.legalProvision.deleteMany();
  await prisma.legalChapter.deleteMany();
  await prisma.legalSource.deleteMany();
  await prisma.user.deleteMany();

  // 1. Create Districts
  const chennai = await prisma.district.create({
    data: { name: 'Chennai', code: 'CHN', state: 'Tamil Nadu' },
  });

  await prisma.district.create({
    data: { name: 'Madurai', code: 'MDU', state: 'Tamil Nadu' },
  });

  // 2. Create Institutions
  const dlsaInst = await prisma.institution.create({
    data: {
      name: 'District Legal Services Authority (DLSA) Chennai',
      type: 'DLSA',
      districtId: chennai.id,
      address: 'City Civil Court Complex, High Court Buildings, Chennai - 600104',
      contactPhone: '044-25342441',
    },
  });

  const courtInst = await prisma.institution.create({
    data: {
      name: 'Principal Sessions Court, Chennai',
      type: 'COURT',
      districtId: chennai.id,
      address: 'High Court Buildings, Chennai - 600104',
    },
  });

  const psInst = await prisma.institution.create({
    data: {
      name: 'B-1 North Beach Police Station',
      type: 'POLICE_STATION',
      districtId: chennai.id,
      address: 'Rajaji Salai, Chennai - 600001',
    },
  });

  const prisonInst = await prisma.institution.create({
    data: {
      name: 'Central Prison Puzhal I (Remand)',
      type: 'PRISON',
      districtId: chennai.id,
      address: 'Puzhal, Chennai - 600066',
    },
  });

  const ngoInst = await prisma.institution.create({
    data: {
      name: 'Tamil Nadu Human Rights & Legal Aid NGO Foundation',
      type: 'NGO',
      districtId: chennai.id,
      address: 'Egmore, Chennai - 600008',
    },
  });

  // 3. Create Entity Records
  const dlsaRecord = await prisma.dLSA.create({
    data: {
      name: 'DLSA Chennai Legal Aid Clinic',
      districtId: chennai.id,
      institutionId: dlsaInst.id,
      contactPerson: 'Secretary, DLSA Chennai',
    },
  });

  const courtRecord = await prisma.court.create({
    data: {
      name: 'Principal Sessions Court, Chennai',
      code: 'COURT-CHN-01',
      type: 'Sessions Court',
      districtId: chennai.id,
      institutionId: courtInst.id,
    },
  });

  const psRecord = await prisma.policeStation.create({
    data: {
      name: 'B-1 North Beach PS',
      code: 'PS-CHN-B1',
      districtId: chennai.id,
      institutionId: psInst.id,
    },
  });

  const prisonRecord = await prisma.prison.create({
    data: {
      name: 'Central Prison Puzhal I',
      code: 'PRISON-CHN-PUZHAL1',
      districtId: chennai.id,
      capacity: 1250,
      institutionId: prisonInst.id,
    },
  });

  // 4. Create System Users (All 11 Roles)
  const passwordHash = await bcrypt.hash('Password123!', 10);

  const familyUser = await prisma.user.create({
    data: {
      email: 'family@demo.urimaikavalan.org',
      passwordHash,
      fullName: 'Kavitha S.',
      phone: '+919876543210',
      role: 'FAMILY',
      isVerified: true,
    },
  });

  const advocateUser = await prisma.user.create({
    data: {
      email: 'advocate@demo.urimaikavalan.org',
      passwordHash,
      fullName: 'Adv. R. Ramanathan',
      phone: '+919840123456',
      role: 'ADVOCATE',
      institutionId: dlsaInst.id,
      isVerified: true,
    },
  });

  await prisma.lawyer.create({
    data: {
      userId: advocateUser.id,
      dlsaId: dlsaRecord.id,
      barCouncilNo: 'TN/1482/2012',
      specialization: 'Criminal Law / Remand & Statutory Bail',
      isPanelLawyer: true,
    },
  });

  const plvUser = await prisma.user.create({
    data: {
      email: 'plv@demo.urimaikavalan.org',
      passwordHash,
      fullName: 'Meenakshi Sundaram (PLV)',
      phone: '+919710987654',
      role: 'PLV',
      institutionId: dlsaInst.id,
      isVerified: true,
    },
  });

  await prisma.pLV.create({
    data: {
      userId: plvUser.id,
      dlsaId: dlsaRecord.id,
      badgeNumber: 'PLV-CHN-2024-042',
      assignedArea: 'Central Prison Puzhal & North Beach PS Area',
    },
  });

  await prisma.user.create({
    data: {
      email: 'dlsa@demo.urimaikavalan.org',
      passwordHash,
      fullName: 'K. Parthiban (DLSA Legal Aid Officer)',
      role: 'DLSA',
      institutionId: dlsaInst.id,
      isVerified: true,
    },
  });

  await prisma.user.create({
    data: {
      email: 'police@demo.urimaikavalan.org',
      passwordHash,
      fullName: 'Inspector V. Inspector (North Beach PS)',
      role: 'POLICE',
      institutionId: psInst.id,
      isVerified: true,
    },
  });

  const prisonUser = await prisma.user.create({
    data: {
      email: 'prison@demo.urimaikavalan.org',
      passwordHash,
      fullName: 'Superintendent Puzhal Central Prison',
      role: 'PRISON',
      institutionId: prisonInst.id,
      isVerified: true,
    },
  });

  await prisma.user.create({
    data: {
      email: 'court@demo.urimaikavalan.org',
      passwordHash,
      fullName: 'Court Registrar Sessions Court',
      role: 'COURT',
      institutionId: courtInst.id,
      isVerified: true,
    },
  });

  await prisma.user.create({
    data: {
      email: 'research@demo.urimaikavalan.org',
      passwordHash,
      fullName: 'Dr. A. Judicial Research Fellow',
      role: 'JUDICIAL_RESEARCH',
      isVerified: true,
    },
  });

  await prisma.user.create({
    data: {
      email: 'ngo@demo.urimaikavalan.org',
      passwordHash,
      fullName: 'S. Legal Aid NGO Coordinator',
      role: 'NGO',
      institutionId: ngoInst.id,
      isVerified: true,
    },
  });

  const reviewerUser = await prisma.user.create({
    data: {
      email: 'reviewer@demo.urimaikavalan.org',
      passwordHash,
      fullName: 'Legal Reviewer Officer',
      role: 'LEGAL_REVIEWER',
      isVerified: true,
    },
  });

  await prisma.user.create({
    data: {
      email: 'admin@demo.urimaikavalan.org',
      passwordHash,
      fullName: 'System Administrator',
      role: 'ADMIN',
      isVerified: true,
    },
  });

  // 5. Ingest Legal Corpus PDFs (Phase 2A & 2B)
  console.log('Seed: Scanning legal-corpus directory for official India Code PDFs...');
  const corpusDir = path.join(__dirname, '../legal-corpus');
  const sources = await LegalSourceService.scanCorpusDirectory(corpusDir, reviewerUser.id);
  console.log(`Seed: Ingested ${sources.length} legal sources with status SOURCE_IMPORTED.`);

  console.log('Seed: Extracting legal provisions page-by-page...');
  await LegalProvisionService.ingestAllCorpusSources(reviewerUser.id);

  // 6. Seed Statutory Legal Rules with Mandatory Provision Provenance (Phase 2D)
  const bnss479 = await prisma.legalProvision.findFirst({
    where: { sectionNumber: '479', actName: { contains: 'Nagarik' } },
  });

  if (bnss479) {
    const rule = await LegalRuleService.createRule(
      {
        ruleCode: 'RULE-BNSS-479-UNDERTRIAL-BAIL',
        title: 'Maximum Period for Undertrial Detention (Section 479 BNSS 2023)',
        description: 'Where a person has undergone detention for up to 1/2 of maximum imprisonment for that offence, he shall be released by the Court on personal bond.',
        sourceLegalProvisionId: bnss479.id,
      },
      reviewerUser.id
    );

    await LegalRuleService.updateRuleStatus({
      ruleId: rule.id,
      reviewerId: reviewerUser.id,
      newStatus: 'VERIFIED',
      notes: 'Verified against Section 479 of BNSS 2023 Gazette text.',
    });
  }

  // 7. Seed Procedural Knowledge Rules (Phase 2D)
  await ProceduralRuleService.createRule(
    {
      ruleCode: 'PROC-REMAND-14-DAY-LIMIT',
      category: 'STATUTORY_REQUIREMENT',
      title: 'Judicial Remand 14-Day Limit',
      description: 'Judicial Magistrate remand orders cannot exceed 15 days at a time.',
      sourceStatus: 'VERIFIED_SOURCE',
      roleBoundary: 'POLICE',
      deadlineDays: 14,
    },
    reviewerUser.id
  );

  await ProceduralRuleService.createRule(
    {
      ruleCode: 'PROC-CHARGESHEET-60-DAY-Milestone',
      category: 'DEADLINE_WINDOW',
      title: '60-Day Investigation Statutory Bail Window',
      description: 'If investigation is not completed within 60 days for offences punishable under 10 years, accused acquires default bail right.',
      sourceStatus: 'VERIFIED_SOURCE',
      roleBoundary: 'ADVOCATE',
      deadlineDays: 60,
    },
    reviewerUser.id
  );

  await ProceduralRuleService.createRule(
    {
      ruleCode: 'PROC-ECOURTS-GATEWAY-SYNC',
      category: 'PROCEDURAL_STEP',
      title: 'eCourts Live Integration Adapter',
      description: 'eCourts API synchronization adapter for cause lists and court orders.',
      sourceStatus: 'SOURCE_REQUIRED',
      roleBoundary: 'COURT',
    },
    reviewerUser.id
  );

  // 8. Create Synthetic Prisoner Records
  const prisoner = await prisma.prisoner.create({
    data: {
      fullName: 'Murugan S. (Synthetic Demo Record)',
      gender: 'Male',
      age: 29,
      prisonId: prisonRecord.id,
      custodyNumber: 'PRISON-PUZHAL-2026-0891',
      custodyStatus: 'JUDICIAL_CUSTODY',
      admissionDate: new Date('2026-07-20'),
      maxSentenceYears: 7.0,
      is436AEligible: false,
    },
  });

  // 9. Create Synthetic Cases
  const demoCase = await prisma.case.create({
    data: {
      caseNumber: 'Crl.OP/2026/1029',
      firNumber: 'FIR-2026-00421',
      courtId: courtRecord.id,
      policeStationId: psRecord.id,
      status: 'BAIL_APPLIED',
      actsAndSections: 'Section 379 IPC / 303 BNS (Theft / Property offense)',
      arrestDate: new Date('2026-07-18'),
      chargesheetDueDate: new Date('2026-09-16'),
      isBailable: true,
    },
  });

  // 10. Case Parties & Assignments
  await prisma.caseParty.create({
    data: {
      caseId: demoCase.id,
      prisonerId: prisoner.id,
      partyType: 'ACCUSED',
      name: 'Murugan S.',
    },
  });

  await prisma.caseFamilyMember.create({
    data: {
      caseId: demoCase.id,
      fullName: 'Kavitha S.',
      relationship: 'Wife',
      contactPhone: '+919876543210',
      isVerified: true,
    },
  });

  await prisma.caseAssignment.create({
    data: { caseId: demoCase.id, userId: familyUser.id, roleAssigned: 'FAMILY' },
  });
  await prisma.caseAssignment.create({
    data: { caseId: demoCase.id, userId: advocateUser.id, roleAssigned: 'ADVOCATE' },
  });
  await prisma.caseAssignment.create({
    data: { caseId: demoCase.id, userId: plvUser.id, roleAssigned: 'PLV' },
  });

  // 11. Case Events
  await prisma.caseEvent.create({
    data: {
      caseId: demoCase.id,
      eventType: 'FIR',
      description: 'First Information Report (FIR-2026-00421) registered at B-1 North Beach PS.',
      eventDate: new Date('2026-07-18T10:30:00Z'),
      location: 'B-1 North Beach PS, Chennai',
    },
  });

  // 12. Notifications
  await prisma.notification.create({
    data: {
      userId: familyUser.id,
      title: 'Bail Application Filed',
      message: 'DLSA Panel Advocate R. Ramanathan has submitted the bail petition for Murugan S.',
    },
  });

  console.log('Seed: Synthetic demo data, Legal Rules & Procedural Knowledge successfully seeded!');
}

main()
  .catch((e) => {
    console.error('Seed Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
