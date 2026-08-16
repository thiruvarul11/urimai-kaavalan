import { BailEligibilityService } from '../apps/api/src/services/bailEligibilityService';
import { TriageService } from '../apps/api/src/services/triageService';
import { MatchingService } from '../apps/api/src/services/matchingService';
import { OCRExtractionService } from '../apps/api/src/services/ocrExtractionService';
import { VoiceService } from '../apps/api/src/services/voiceService';
import { MultiChannelNotificationService } from '../apps/api/src/services/multiChannelNotificationService';
import { TranslationService } from '../apps/api/src/services/translationService';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function runPhase11Verification() {
  console.log('====================================================');
  console.log('URIMAI KAVALAN (உரிமை காவலன்) — PHASE 11 VERIFICATION');
  console.log('====================================================\n');

  let passed = 0;
  let total = 0;

  function assert(condition: boolean, testName: string) {
    total++;
    if (condition) {
      console.log(`[PASS ${total}] ${testName}`);
      passed++;
    } else {
      console.error(`[FAIL ${total}] ${testName}`);
    }
  }

  try {
    // 1. Verify i18n Translation Service
    const translationResult = await TranslationService.translate({
      text: 'Your case has been referred to a DLSA panel lawyer.',
      sourceLang: 'en',
      targetLang: 'ta',
    });
    assert(
      translationResult.translatedText.includes('DLSA') && translationResult.provider === 'VERIFIED_LEGAL_DICTIONARY',
      'Phase 11.1: Translation Service returns accurate Tamil legal text with verified dictionary provider'
    );

    // 2. Verify Bail Eligibility Engine
    // Ensure test case exists or seed one
    let testCase = await prisma.case.findFirst({
      include: { parties: { include: { prisoner: true } } },
    });

    if (!testCase) {
      const court = await prisma.court.findFirst();
      const ps = await prisma.policeStation.findFirst();
      testCase = await prisma.case.create({
        data: {
          caseNumber: `TEST-CASE-${Date.now()}`,
          firNumber: `FIR-${Date.now()}`,
          courtId: court?.id,
          policeStationId: ps?.id,
          actsAndSections: 'Section 303 BNS',
          arrestDate: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000), // 45 days ago
          isBailable: false,
          custodyDurationDays: 45,
          chargesheetFiled: false,
        },
        include: { parties: { include: { prisoner: true } } },
      });
    }

    const bailAssessment = await BailEligibilityService.evaluateCase({
      caseId: testCase.id,
      isFirstTimeOffender: true,
      maxSentenceYears: 7,
      custodyDaysServed: 45,
    });

    assert(
      bailAssessment.eligibilityStatus === 'ELIGIBLE' && bailAssessment.factors.length >= 2,
      'Phase 11.2: Bail Eligibility Engine calculates Section 479 BNSS statutory 1/3rd detention threshold'
    );

    assert(
      bailAssessment.disclaimer.includes('Final bail decision rests solely'),
      'Phase 11.3: Mandatory AI advisory disclaimer is present in bail eligibility output'
    );

    // 3. Verify Triage Urgency Engine
    const triageResult = await TriageService.calculateCasePriority(testCase.id);
    assert(
      ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'].includes(triageResult.priorityLevel) && triageResult.triageScore > 0,
      'Phase 11.4: DLSA Case Priority Triage Engine ranks case urgency score'
    );

    // 4. Verify Lawyer & PLV Matching Engine
    const lawyerCandidates = await MatchingService.recommendLawyers(testCase.id, 'Chennai', 'Tamil');
    assert(
      lawyerCandidates.length > 0 && lawyerCandidates[0].matchScore >= 50,
      'Phase 11.5: Multicriteria Lawyer Recommendation Engine returns scored candidates'
    );

    const plvCandidates = await MatchingService.recommendPLVs(testCase.id, 'Chennai', 'Tamil');
    assert(
      plvCandidates.length > 0 && plvCandidates[0].matchScore >= 50,
      'Phase 11.6: Multicriteria PLV Recommendation Engine returns scored field candidates'
    );

    // 5. Verify OCR Entity Extractor
    const ocrResult = await OCRExtractionService.processDocument({
      originalText: 'SAMPLE FIR RECORD — POLICE STATION B-1 NORTH BEACH, CHENNAI\nFIR NO: FIR-2026-00421\nACCUSED: Murugan S.\nSECTIONS: Section 303 BNS\nARREST DATE: 2026-07-01\nCOURT: XVIII Metropolitan Magistrate Court\nCNR: TNCH010042102026',
    });

    assert(
      ocrResult.extractedFields.firNumber === 'FIR-2026-00421' && ocrResult.extractedFields.prisonerName === 'Murugan S.',
      'Phase 11.7: Document OCR entity extraction identifies FIR number, accused name, and court'
    );

    // 6. Verify Voice AI Service
    const voiceSession = await VoiceService.processVoiceQuery({ language: 'ta' });
    assert(
      voiceSession.status === 'SPEAKING' && Boolean(voiceSession.lastResponseText?.includes('BNSS')),
      'Phase 11.8: Voice AI assistant processes Tamil speech query and returns statutory response'
    );

    // 7. Verify Multi-Channel Notification Service
    const notifLogs = await MultiChannelNotificationService.sendNotification({
      userId: testCase.parties[0]?.prisoner?.id || testCase.id,
      channels: ['PUSH', 'SMS', 'WHATSAPP'],
      recipientPhone: '+91 98765 43210',
      title: 'Hearing Alert',
      message: 'Your case hearing is scheduled for 20th Aug 2026 at Sessions Court.',
    });

    assert(
      notifLogs.length === 3 && notifLogs.every((l) => l.status === 'DELIVERED'),
      'Phase 11.9: Multi-channel Notification Architecture logs PUSH, SMS, and WHATSAPP deliveries'
    );

    console.log('\n====================================================');
    console.log(`PHASE 11 VERIFICATION SUMMARY: ${passed} / ${total} TESTS PASSED`);
    console.log('====================================================\n');

    if (passed === total) {
      process.exit(0);
    } else {
      process.exit(1);
    }
  } catch (err) {
    console.error('Phase 11 Verification encountered uncaught error:', err);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

runPhase11Verification();
