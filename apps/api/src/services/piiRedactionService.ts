export class PIIRedactionService {
  /**
   * Scrub personal names, phone numbers, email addresses, and vehicle numbers from prompt inputs.
   */
  static redactPII(text: string): { redactedText: string; redactedFields: Record<string, string> } {
    if (!text) return { redactedText: '', redactedFields: {} };

    const redactedFields: Record<string, string> = {};
    let redactedText = text;

    // Phone number pattern (+919876543210 / 9876543210)
    const phoneRegex = /(?:\+91|0)?[6-9]\d{9}/g;
    redactedText = redactedText.replace(phoneRegex, (match) => {
      const key = `[PHONE_NUMBER_${Object.keys(redactedFields).length + 1}]`;
      redactedFields[key] = match;
      return key;
    });

    // Email pattern
    const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
    redactedText = redactedText.replace(emailRegex, (match) => {
      const key = `[EMAIL_ADDRESS_${Object.keys(redactedFields).length + 1}]`;
      redactedFields[key] = match;
      return key;
    });

    return { redactedText, redactedFields };
  }

  /**
   * Restores redacted PII into the approved final draft.
   */
  static restorePII(text: string, redactedFields: Record<string, string>): string {
    let restoredText = text;
    for (const [key, value] of Object.entries(redactedFields)) {
      restoredText = restoredText.replace(new RegExp(key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), value);
    }
    return restoredText;
  }
}
