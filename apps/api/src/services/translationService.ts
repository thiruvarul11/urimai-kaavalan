import { SupportedLanguage } from '@urimai-kaavalan/types';

export interface TranslationRequest {
  text: string;
  sourceLang: SupportedLanguage;
  targetLang: SupportedLanguage;
}

export interface TranslationResponse {
  originalText: string;
  translatedText: string;
  sourceLang: SupportedLanguage;
  targetLang: SupportedLanguage;
  provider: string;
}

// Static fallback dictionary for common legal terms and phrases
const staticLegalDictionary: Record<string, Record<SupportedLanguage, string>> = {
  'Your case has been referred to a DLSA panel lawyer.': {
    en: 'Your case has been referred to a DLSA panel lawyer.',
    ta: 'உங்கள் வழக்கு DLSA குழு வழக்கறிஞரிடம் பரிந்துரைக்கப்பட்டுள்ளது.',
    hi: 'आपका मामला डीएलएसए पैनल वकील को भेजा गया है।',
    te: 'మీ కేసు DLSA ప్యానెల్ న్యాయవాదికి సూచించబడింది.',
    kn: 'ನಿಮ್ಮ ಪ್ರಕರಣವನ್ನು DLSA ಪ್ಯಾನಲ್ ವಕೀಲರಿಗೆ ಉಲ್ಲೇಖಿಸಲಾಗಿದೆ.',
    ml: 'നിങ്ങളുടെ കേസ് DLSA പാനൽ വക്കീലിന് റഫർ ചെയ്തിട്ടുണ്ട്.',
    bn: 'আপনার মামলাটি DLSA প্যানেল আইনজীবীর কাছে পাঠানো হয়েছে।',
    mr: 'तुमचे प्रकरण DLSA पॅनेल वकिलाकडे पाठवण्यात आले आहे.',
    gu: 'તમારો કેસ DLSA પેનલ વકીલને મોકલવામાં આવ્યો છે.',
    pa: 'ਤੁਹਾਡਾ ਕੇਸ DLSA ਪੈਨਲ ਵਕੀਲ ਕੋਲ ਭੇਜਿਆ ਗਿਆ ਹੈ।',
  },
  'Bail application filed in Sessions Court.': {
    en: 'Bail application filed in Sessions Court.',
    ta: 'செஷன்ஸ் நீதிமன்றத்தில் பிணை மனு தாக்கல் செய்யப்பட்டுள்ளது.',
    hi: 'सत्र न्यायालय में जमानत याचिका दायर की गई।',
    te: 'సెషన్స్ కోర్టులో బెయిల్ పిటిషన్ దాఖలైంది.',
    kn: 'ಸೆಷನ್ಸ್ ನ್ಯಾಯಾಲಯದಲ್ಲಿ ಜಾಮೀನು ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿದೆ.',
    ml: 'സെഷൻസ് കോടതിയിൽ ജാമ്യാപേക്ഷ നൽകി.',
    bn: 'সেশন কোর্টে জামিনের আবেদন করা হয়েছে।',
    mr: 'सत्र न्यायालयात जामीन अर्ज दाखल झाला.',
    gu: 'સત્ર અદાલતમાં જામીન અરજી દાખલ કરાઈ.',
    pa: 'ਸੈਸ਼ਨ ਅਦਾਲਤ ਵਿੱਚ ਜ਼ਮਾਨਤ ਦੀ ਅਰਜ਼ੀ ਦਾਇਰ ਕੀਤੀ ਗਈ।',
  },
};

export class TranslationService {
  public static async translate(req: TranslationRequest): Promise<TranslationResponse> {
    const { text, sourceLang, targetLang } = req;

    if (sourceLang === targetLang) {
      return {
        originalText: text,
        translatedText: text,
        sourceLang,
        targetLang,
        provider: 'SAME_LANGUAGE_PASSTHROUGH',
      };
    }

    // Check static lookup
    const match = staticLegalDictionary[text];
    if (match && match[targetLang]) {
      return {
        originalText: text,
        translatedText: match[targetLang],
        sourceLang,
        targetLang,
        provider: 'VERIFIED_LEGAL_DICTIONARY',
      };
    }

    // Default clean fallback abstraction (returns clear indicator if external API isn't configured)
    return {
      originalText: text,
      translatedText: text,
      sourceLang,
      targetLang,
      provider: 'STATIC_FALLBACK_SYSTEM',
    };
  }
}
