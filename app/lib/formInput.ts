/** Letters of any language, such as Tamil, plus the marks used in names */
export const cleanName = (value: string) => value.replace(/[^\p{L}\p{M}\s.'’-]/gu, '');

/** Digits only, without the +91 or 0 that phones and autofill put in front of a 10-digit number */
export const cleanPhone = (value: string) => value.replace(/\D/g, '').replace(/^(?:91|0)(?=\d{10}$)/, '');
