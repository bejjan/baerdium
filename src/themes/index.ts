import makeDarkThemeConfig from './dark';
import makeDefaultThemeConfig from './default';
import { themeBrandPrimary } from './legacy';
import withMacOSLook from './macos';

export enum ThemeType {
  default = 'default',
  dark = 'dark',
}

export const theme = (
  themeId: ThemeType,
  brandColor: string = themeBrandPrimary,
  platform: string = process.platform,
) => {
  const isDark = themeId === ThemeType.dark;
  const config = isDark
    ? makeDarkThemeConfig(brandColor)
    : makeDefaultThemeConfig(brandColor);
  return platform === 'darwin' ? withMacOSLook(config, isDark) : config;
};

const defaultThemeConfigWithDefaultAccentColor =
  makeDefaultThemeConfig(themeBrandPrimary);

export type Theme = typeof defaultThemeConfigWithDefaultAccentColor;
