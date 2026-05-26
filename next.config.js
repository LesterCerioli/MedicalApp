/** @type {import('next').NextConfig} */
const nextConfig = {
  i18n: {
    locales: ['en', 'pt'],
    defaultLocale: 'en',
    localeDetection: true // detecta automaticamente o idioma do navegador
  }
};

module.exports = nextConfig;
