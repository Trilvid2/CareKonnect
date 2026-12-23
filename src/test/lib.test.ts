import { onlyDigits, toInternational } from '../lib/phone';

describe('phone helpers', () => {
  it('builds an international number and drops the leading zero', () => {
    expect(toInternational('+234', '0801 234 5678')).toBe('+2348012345678');
    expect(toInternational('+44', '7700 900123')).toBe('+447700900123');
  });
  it('rejects numbers that are too short or too long', () => {
    expect(toInternational('+234', '12345')).toBeNull();
    expect(toInternational('+234', '1234567890123')).toBeNull();
  });
  it('keeps digits only, up to the limit', () => {
    expect(onlyDigits('12a3-4 56789')).toBe('123456');
  });
});