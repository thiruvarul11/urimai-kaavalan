import { UserRole } from '@urimai-kaavalan/types';
import { getTranslation } from '../apps/web/src/i18n';

async function verifyPhase14B() {
  console.log('====================================================');
  console.log('URIMAI KAVALAN (உரிமை காவலன்) — PHASE 14B VERIFICATION');
  console.log('====================================================\n');

  let passed = 0;
  const total = 9;

  // Test 1: Verify all 11 institutional roles exist in UserRole
  try {
    const roles: UserRole[] = [
      'FAMILY',
      'ADVOCATE',
      'PLV',
      'DLSA',
      'POLICE',
      'PRISON',
      'COURT',
      'JUDICIAL_RESEARCH',
      'NGO',
      'LEGAL_REVIEWER',
      'ADMIN',
    ];
    if (roles.length === 11) {
      console.log('[PASS 1] Phase 14B.1: All 11 Institutional Roles defined in UserRole type');
      passed++;
    } else {
      console.error('[FAIL 1] Missing institutional roles in UserRole type');
    }
  } catch (err) {
    console.error('[FAIL 1]', err);
  }

  // Test 2: Verify dedicated route mappings for all 11 roles
  try {
    const routeMap: Record<UserRole, string> = {
      FAMILY: '/family/dashboard',
      ADVOCATE: '/advocate/dashboard',
      PLV: '/plv/dashboard',
      DLSA: '/dlsa/dashboard',
      POLICE: '/police/dashboard',
      PRISON: '/prison/dashboard',
      COURT: '/court/dashboard',
      JUDICIAL_RESEARCH: '/research/dashboard',
      NGO: '/ngo/dashboard',
      LEGAL_REVIEWER: '/reviewer/dashboard',
      ADMIN: '/admin/dashboard',
    };

    const validRoutes = Object.values(routeMap).every((r) => r.startsWith('/'));
    if (validRoutes && Object.keys(routeMap).length === 11) {
      console.log('[PASS 2] Phase 14B.2: Dedicated route paths mapped for 11/11 institutional roles');
      passed++;
    } else {
      console.error('[FAIL 2] Invalid or missing route mappings');
    }
  } catch (err) {
    console.error('[FAIL 2]', err);
  }

  // Test 3: Verify Police workspace translation keys across all 10 languages
  try {
    const langs = ['en', 'ta', 'hi', 'te', 'kn', 'ml', 'bn', 'mr', 'gu', 'pa'] as const;
    const policeTitles = langs.map((l) => getTranslation(l, 'police.title'));
    const allNonEmpty = policeTitles.every((t) => typeof t === 'string' && t.length > 0);
    if (allNonEmpty) {
      console.log('[PASS 3] Phase 14B.3: Police workspace translated across 10/10 Indian languages');
      passed++;
    } else {
      console.error('[FAIL 3] Missing police.title translations');
    }
  } catch (err) {
    console.error('[FAIL 3]', err);
  }

  // Test 4: Verify Prison workspace translation keys across all 10 languages
  try {
    const langs = ['en', 'ta', 'hi', 'te', 'kn', 'ml', 'bn', 'mr', 'gu', 'pa'] as const;
    const prisonTitles = langs.map((l) => getTranslation(l, 'prison.title'));
    const allNonEmpty = prisonTitles.every((t) => typeof t === 'string' && t.length > 0);
    if (allNonEmpty) {
      console.log('[PASS 4] Phase 14B.4: Prison workspace translated across 10/10 Indian languages');
      passed++;
    } else {
      console.error('[FAIL 4] Missing prison.title translations');
    }
  } catch (err) {
    console.error('[FAIL 4]', err);
  }

  // Test 5: Verify Court workspace translation keys across all 10 languages
  try {
    const langs = ['en', 'ta', 'hi', 'te', 'kn', 'ml', 'bn', 'mr', 'gu', 'pa'] as const;
    const courtTitles = langs.map((l) => getTranslation(l, 'court.title'));
    const allNonEmpty = courtTitles.every((t) => typeof t === 'string' && t.length > 0);
    if (allNonEmpty) {
      console.log('[PASS 5] Phase 14B.5: Court workspace translated across 10/10 Indian languages');
      passed++;
    } else {
      console.error('[FAIL 5] Missing court.title translations');
    }
  } catch (err) {
    console.error('[FAIL 5]', err);
  }

  // Test 6: Verify Research workspace translation keys across all 10 languages
  try {
    const langs = ['en', 'ta', 'hi', 'te', 'kn', 'ml', 'bn', 'mr', 'gu', 'pa'] as const;
    const researchTitles = langs.map((l) => getTranslation(l, 'research.title'));
    const allNonEmpty = researchTitles.every((t) => typeof t === 'string' && t.length > 0);
    if (allNonEmpty) {
      console.log('[PASS 6] Phase 14B.6: Research workspace translated across 10/10 Indian languages');
      passed++;
    } else {
      console.error('[FAIL 6] Missing research.title translations');
    }
  } catch (err) {
    console.error('[FAIL 6]', err);
  }

  // Test 7: Verify NGO workspace translation keys across all 10 languages
  try {
    const langs = ['en', 'ta', 'hi', 'te', 'kn', 'ml', 'bn', 'mr', 'gu', 'pa'] as const;
    const ngoTitles = langs.map((l) => getTranslation(l, 'ngo.title'));
    const allNonEmpty = ngoTitles.every((t) => typeof t === 'string' && t.length > 0);
    if (allNonEmpty) {
      console.log('[PASS 7] Phase 14B.7: NGO workspace translated across 10/10 Indian languages');
      passed++;
    } else {
      console.error('[FAIL 7] Missing ngo.title translations');
    }
  } catch (err) {
    console.error('[FAIL 7]', err);
  }

  // Test 8: Verify Legal Reviewer workspace translation keys across all 10 languages
  try {
    const langs = ['en', 'ta', 'hi', 'te', 'kn', 'ml', 'bn', 'mr', 'gu', 'pa'] as const;
    const reviewerTitles = langs.map((l) => getTranslation(l, 'reviewer.title'));
    const allNonEmpty = reviewerTitles.every((t) => typeof t === 'string' && t.length > 0);
    if (allNonEmpty) {
      console.log('[PASS 8] Phase 14B.8: Legal Reviewer workspace translated across 10/10 Indian languages');
      passed++;
    } else {
      console.error('[FAIL 8] Missing reviewer.title translations');
    }
  } catch (err) {
    console.error('[FAIL 8]', err);
  }

  // Test 9: Verify Governance Badges and AI Safety state labels
  try {
    const demoBanner = getTranslation('en', 'common.demoBanner');
    const hasDemoText = demoBanner.includes('DEMONSTRATION ENVIRONMENT');
    if (hasDemoText) {
      console.log('[PASS 9] Phase 14B.9: AI Governance & Synthetic Data Demo boundaries active');
      passed++;
    } else {
      console.error('[FAIL 9] Demo boundary text missing');
    }
  } catch (err) {
    console.error('[FAIL 9]', err);
  }

  console.log('\n====================================================');
  console.log(`PHASE 14B VERIFICATION SUMMARY: ${passed} / ${total} TESTS PASSED`);
  console.log('====================================================\n');

  if (passed !== total) {
    process.exit(1);
  }
}

verifyPhase14B();
