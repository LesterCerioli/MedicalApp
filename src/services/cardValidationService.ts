export type CardValidationRules = {
    cardNumberLength: number | number[];
    cvvLength: number;
  };
  
  export const CARD_VALIDATION_RULES: Record<string, CardValidationRules> = {
    'Visa': { cardNumberLength: 16, cvvLength: 3 },
    'Mastercard': { cardNumberLength: 16, cvvLength: 3 },
    'American Express': { cardNumberLength: 15, cvvLength: 4 },
    'Discover': { cardNumberLength: 16, cvvLength: 3 },
    'Diners Club': { cardNumberLength: [14, 15, 16], cvvLength: 3 },
    'JCB': { cardNumberLength: 16, cvvLength: 3 },
    'Unknown': { cardNumberLength: 16, cvvLength: 3 }
  };
  
  export const CardAdministrators = [
    "Visa",
    "Mastercard",
    "Diners Club",
    "JCB",
    "Discover",
    "American Express"
  ];
  
  export const getCardNumberMaxLength = (cardType: string): number => {
    const rules = CARD_VALIDATION_RULES[cardType] || CARD_VALIDATION_RULES['Unknown'];
    return Array.isArray(rules.cardNumberLength) 
      ? Math.max(...rules.cardNumberLength) 
      : rules.cardNumberLength;
  };
  
  export const getCVVMaxLength = (cardType: string): number => {
    return CARD_VALIDATION_RULES[cardType]?.cvvLength || 3;
  };
  
  export const validateCardNumber = (cardNumber: string, cardType: string): boolean => {
    if (!/^\d+$/.test(cardNumber)) return false;
    const rules = CARD_VALIDATION_RULES[cardType] || CARD_VALIDATION_RULES['Unknown'];
    return Array.isArray(rules.cardNumberLength)
      ? rules.cardNumberLength.includes(cardNumber.length)
      : cardNumber.length === rules.cardNumberLength;
  };
  
  export const validateCVV = (cvv: string, cardType: string): boolean => {
    if (!/^\d+$/.test(cvv)) return false;
    const rules = CARD_VALIDATION_RULES[cardType] || CARD_VALIDATION_RULES['Unknown'];
    return cvv.length === rules.cvvLength;
  };