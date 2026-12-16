import color from 'color';

import type makeDefaultThemeConfig from './default';

type ThemeConfig = ReturnType<typeof makeDefaultThemeConfig>;

/**
 * Adjusts a theme so form controls look like macOS: rounder corners,
 * System Settings-style switches and quieter inputs and buttons.
 * The accent color the user picked is kept.
 */
export default function withMacOSLook(
  config: ThemeConfig,
  isDark: boolean,
): ThemeConfig {
  const { brandPrimary } = config;
  const hairline = isDark ? 'rgba(255, 255, 255, 0.12)' : 'rgba(0, 0, 0, 0.12)';
  const fieldBackground = isDark ? 'rgba(255, 255, 255, 0.06)' : '#FFF';
  const textColor = isDark
    ? 'rgba(255, 255, 255, 0.88)'
    : 'rgba(0, 0, 0, 0.85)';
  const secondaryButton = isDark
    ? 'rgba(255, 255, 255, 0.14)'
    : 'rgba(0, 0, 0, 0.06)';
  const inputHeight = 32;

  return {
    ...config,

    borderRadius: '10px',
    borderRadiusSmall: '6px',

    labelColor: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(0, 0, 0, 0.55)',

    inputColor: textColor,
    inputHeight,
    inputBackground: fieldBackground,
    inputBorder: `1px solid ${hairline}`,
    inputPrefixBackground: secondaryButton,

    // A switch like System Settings: the track takes the accent color when
    // on, and the knob stays white.
    toggleBackground: isDark
      ? 'rgba(255, 255, 255, 0.2)'
      : 'rgba(0, 0, 0, 0.12)',
    toggleBackgroundActive: brandPrimary,
    toggleButton: '#FFF',
    toggleButtonActive: '#FFF',
    toggleWidth: 38,
    toggleHeight: 22,

    buttonSecondaryBackground: secondaryButton,
    buttonSecondaryTextColor: textColor,
    buttonHeight: inputHeight,

    selectBackground: fieldBackground,
    selectBorder: `1px solid ${hairline}`,
    selectHeight: inputHeight,
    selectColor: textColor,
    selectPopupBackground: isDark ? '#2c2c2e' : '#FFF',
    selectOptionColor: textColor,
    selectOptionBorder: '0',
    selectOptionItemHover: color(brandPrimary).alpha(0.12).string(),
    selectOptionItemHoverColor: textColor,
  };
}
