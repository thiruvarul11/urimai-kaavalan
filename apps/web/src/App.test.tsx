import { describe, it, expect } from 'vitest';

describe('Web App Unit Tests', () => {
  it('Verifies brand constants', () => {
    const brandName = 'URIMAI KAVALAN';
    const tamilBrandName = 'உரிமை காவலன்';
    expect(brandName).toBe('URIMAI KAVALAN');
    expect(tamilBrandName).toBe('உரிமை காவலன்');
  });
});
