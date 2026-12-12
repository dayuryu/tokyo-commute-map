import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig: NextConfig = {
  // dev-only floating indicator を左下に逃がす（Legend は右下、
  // HeaderMenu は右上にあるため、左下は空いている）。
  // prod ビルドには影響しない。
  devIndicators: {
    position: 'bottom-left',
  },
  // /menkyo は public/menkyo/ に置いた静的ページ（免許シミュレーター）。
  // 拡張子の無い URL は i18n middleware が拾って 404 になるので、index.html へ送る。
  async redirects() {
    return [
      { source: '/menkyo', destination: '/menkyo/index.html', permanent: false },
    ];
  },
};

export default withNextIntl(nextConfig);
