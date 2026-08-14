import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seed: Starting synthetic demo data seeding for Urimai Kavalan...');

  // Clean existing tables safely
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

  // 4. Create System Users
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
      email: 'admin@demo.urimaikavalan.org',
      passwordHash,
      fullName: 'System Administrator',
      role: 'ADMIN',
      isVerified: true,
    },
  });

  // 5. Create Synthetic Prisoner Records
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

  // 6. Create Synthetic Cases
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

  // 7. Case Parties & Assignments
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

  // Create assignments individually for SQLite compatibility
  await prisma.caseAssignment.create({
    data: { caseId: demoCase.id, userId: familyUser.id, roleAssigned: 'FAMILY' },
  });
  await prisma.caseAssignment.create({
    data: { caseId: demoCase.id, userId: advocateUser.id, roleAssigned: 'ADVOCATE' },
  });
  await prisma.caseAssignment.create({
    data: { caseId: demoCase.id, userId: plvUser.id, roleAssigned: 'PLV' },
  });

  // 8. Case Events
  await prisma.caseEvent.create({
    data: {
      caseId: demoCase.id,
      eventType: 'FIR',
      description: 'First Information Report (FIR-2026-00421) registered at B-1 North Beach PS.',
      eventDate: new Date('2026-07-18T10:30:00Z'),
      location: 'B-1 North Beach PS, Chennai',
    },
  });
  await prisma.caseEvent.create({
    data: {
      caseId: demoCase.id,
      eventType: 'ARREST',
      description: 'Accused Murugan S. detained and produced before Judicial Magistrate.',
      eventDate: new Date('2026-07-18T16:00:00Z'),
      location: 'Chennai Magistrate Court',
    },
  });
  await prisma.caseEvent.create({
    data: {
      caseId: demoCase.id,
      eventType: 'REMAND',
      description: 'Remanded to 14 days judicial custody at Central Prison Puzhal I.',
      eventDate: new Date('2026-07-19T11:00:00Z'),
      location: 'Central Prison Puzhal I',
    },
  });
  await prisma.caseEvent.create({
    data: {
      caseId: demoCase.id,
      eventType: 'BAIL_APPLICATION',
      description: 'Statutory legal aid bail application drafted by DLSA Panel Advocate.',
      eventDate: new Date('2026-08-05T14:20:00Z'),
      location: 'DLSA Clinic Chennai',
    },
  });
  await prisma.caseEvent.create({
    data: {
      caseId: demoCase.id,
      eventType: 'HEARING',
      description: 'Bail hearing scheduled before Principal Sessions Judge.',
      eventDate: new Date('2026-08-20T10:30:00Z'),
      location: 'Court Hall No. 4, Sessions Court, Chennai',
    },
  });

  // 9. Case Documents
  await prisma.document.create({
    data: {
      caseId: demoCase.id,
      title: 'Copy of FIR No. 421/2026',
      category: 'FIR',
      mimeType: 'application/pdf',
      fileUrl: 'https://demo.urimaikavalan.org/docs/fir_421_2026.pdf',
      versions: {
        create: {
          versionNo: 1,
          fileHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
          uploadedBy: prisonUser.id,
        },
      },
    },
  });

  // 10. Notifications
  await prisma.notification.create({
    data: {
      userId: familyUser.id,
      title: 'Bail Application Filed',
      message: 'DLSA Panel Advocate R. Ramanathan has submitted the bail petition for Murugan S.',
    },
  });
  await prisma.notification.create({
    data: {
      userId: familyUser.id,
      title: 'Upcoming Hearing Reminder',
      message: 'Bail hearing is scheduled for 20th August 2026 at Court Hall No. 4.',
    },
  });
  await prisma.notification.create({
    data: {
      userId: advocateUser.id,
      title: 'New Legal Aid Case Assigned',
      message: 'You have been assigned as Panel Advocate for Case Crl.OP/2026/1029 by DLSA Chennai.',
    },
  });

  console.log('Seed: Synthetic demo data successfully seeded!');
}

main()
  .catch((e) => {
    console.error('Seed Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
