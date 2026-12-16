import { type ThemeType, theme } from '../../src/themes';
import makeDarkThemeConfig from '../../src/themes/dark';
import makeDefaultThemeConfig from '../../src/themes/default';

describe('Load theme', () => {
  it('loads default theme', () => {
    const { colorBackground } = theme('default' as ThemeType);
    expect(colorBackground).toBe(
      makeDefaultThemeConfig('default').colorBackground,
    );
  });

  it('loads dark theme', () => {
    const { colorBackground } = theme('dark' as ThemeType);
    expect(colorBackground).toBe(makeDarkThemeConfig('dark').colorBackground);
  });
});

describe('macOS look', () => {
  it('keeps the theme unchanged on other platforms', () => {
    expect(theme('default' as ThemeType, '#7266F0', 'linux')).toEqual(
      makeDefaultThemeConfig('#7266F0'),
    );
  });

  it('uses a System Settings-style switch on macOS', () => {
    const mac = theme('default' as ThemeType, '#007AFF', 'darwin');
    expect(mac.toggleBackgroundActive).toBe('#007AFF');
    expect(mac.toggleButtonActive).toBe('#FFF');
    expect(mac.borderRadiusSmall).toBe('6px');
  });

  it('applies to the dark theme on macOS', () => {
    const mac = theme('dark' as ThemeType, '#007AFF', 'darwin');
    expect(mac.colorBackground).toBe(
      makeDarkThemeConfig('#007AFF').colorBackground,
    );
    expect(mac.toggleBackgroundActive).toBe('#007AFF');
  });
});
