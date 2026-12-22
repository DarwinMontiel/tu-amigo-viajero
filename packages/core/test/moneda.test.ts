import { describe, expect, it } from 'vitest';
import { contar } from '../src/index.ts';

describe('contar', () => {
  it('usa el singular solo con uno', () => {
    expect(contar(0, 'plataforma', 'plataformas')).toBe('0 plataformas');
    expect(contar(1, 'plataforma', 'plataformas')).toBe('1 plataforma');
    expect(contar(3, 'plataforma', 'plataformas')).toBe('3 plataformas');
  });
});
