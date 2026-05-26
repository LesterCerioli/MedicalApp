import { generatePatientId } from './idGenerators';

describe('generatePatientId', () => {
  it('should return a string', () => {
    const id = generatePatientId();
    expect(typeof id).toBe('string');
  });

  it('should return a string of length 10', () => {
    const id = generatePatientId();
    expect(id.length).toBe(10);
  });

  it('should return a string with 4 uppercase letters followed by 6 digits', () => {
    const id = generatePatientId();
    const idRegex = /^[A-Z]{4}[0-9]{6}$/;
    expect(id).toMatch(idRegex);
  });

  it('should return different IDs on subsequent calls (high probability)', () => {
    const id1 = generatePatientId();
    const id2 = generatePatientId();
    expect(id1).not.toBe(id2);
  });
});
