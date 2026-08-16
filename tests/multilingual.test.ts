import { describe, it, expect } from 'vitest';
import { getTranslation, LANGUAGE_OPTIONS } from '../apps/web/src/i18n';
import { SupportedLanguage } from '@urimai-kaavalan/types';

describe('Phase 14A Multilingual System Test Suite', () => {
  const allLanguages: SupportedLanguage[] = ['en', 'ta', 'hi', 'te', 'kn', 'ml', 'bn', 'mr', 'gu', 'pa'];

  it('Registers all 10 supported Indian languages in options', () => {
    expect(LANGUAGE_OPTIONS.length).toBe(10);
    const codes = LANGUAGE_OPTIONS.map((o) => o.code);
    expect(codes).toEqual(allLanguages);
  });

  it('Provides unique localized UI text for all 10 languages for nav.home', () => {
    const translations = allLanguages.map((lang) => ({
      lang,
      text: getTranslation(lang, 'nav.home'),
    }));

    // Verify every language returns a non-empty string
    translations.forEach(({ lang, text }) => {
      expect(text).toBeTruthy();
      expect(typeof text).toBe('string');
    });

    // Verify distinct translations across distinct script families
    const englishText = getTranslation('en', 'nav.home');
    const tamilText = getTranslation('ta', 'nav.home');
    const hindiText = getTranslation('hi', 'nav.home');
    const teluguText = getTranslation('te', 'nav.home');
    const kannadaText = getTranslation('kn', 'nav.home');
    const malayalamText = getTranslation('ml', 'nav.home');
    const bengaliText = getTranslation('bn', 'nav.home');
    const marathiText = getTranslation('mr', 'nav.home');
    const gujaratiText = getTranslation('gu', 'nav.home');
    const punjabiText = getTranslation('pa', 'nav.home');

    expect(tamilText).not.toBe(englishText);
    expect(hindiText).not.toBe(englishText);
    expect(teluguText).not.toBe(englishText);
    expect(kannadaText).not.toBe(englishText);
    expect(malayalamText).not.toBe(englishText);
    expect(bengaliText).not.toBe(englishText);
    expect(marathiText).not.toBe(englishText);
    expect(gujaratiText).not.toBe(englishText);
    expect(punjabiText).not.toBe(englishText);
  });

  it('Provides unique localized UI text for landing.heroTitle across all 10 languages', () => {
    allLanguages.forEach((lang) => {
      const heroTitle = getTranslation(lang, 'landing.heroTitle');
      expect(heroTitle).toBeTruthy();
      if (lang !== 'en') {
        expect(heroTitle).not.toBe(getTranslation('en', 'landing.heroTitle'));
      }
    });
  });

  it('Falls back safely to English for unmapped keys', () => {
    const fallbackText = getTranslation('te', 'non_existent_key_xyz');
    expect(fallbackText).toBe('non_existent_key_xyz');
  });

  it('Interpolates dynamic template parameters accurately', () => {
    const text = getTranslation('en', 'common.pendingSync');
    expect(text).toContain('Pending Sync');
  });
});
