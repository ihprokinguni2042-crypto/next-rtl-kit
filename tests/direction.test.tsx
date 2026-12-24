// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { DirectionProvider, useDirection } from '../src/index.js';

afterEach(() => {
  cleanup();
});

function Probe() {
  const { dir, isRtl, locale, toggleDirection, setLocale } = useDirection();
  return (
    <div>
      <span data-testid="state">{`${dir}:${String(isRtl)}:${locale}`}</span>
      <button type="button" onClick={toggleDirection}>
        toggle
      </button>
      <button type="button" onClick={() => setLocale('ar-SA')}>
        ar
      </button>
    </div>
  );
}

describe('DirectionProvider & useDirection', () => {
  it('provides initial direction from locale and updates state on toggle and locale change', () => {
    render(
      <DirectionProvider initialLocale="ar-EG" syncDocument={false}>
        <Probe />
      </DirectionProvider>,
    );

    expect(screen.getByTestId('state').textContent).toBe('rtl:true:ar-EG');

    fireEvent.click(screen.getByText('toggle'));
    expect(screen.getByTestId('state').textContent).toBe('ltr:false:en');

    fireEvent.click(screen.getByText('ar'));
    expect(screen.getByTestId('state').textContent).toBe('rtl:true:ar-SA');
  });
});
