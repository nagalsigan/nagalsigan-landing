import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Pretendard',
      cssVariable: '--font-pretendard',
      options: {
        variants: [
          { weight: 400, style: 'normal', src: ['./src/assets/fonts/Pretendard-Regular.subset.woff2'] },
          { weight: 600, style: 'normal', src: ['./src/assets/fonts/Pretendard-SemiBold.subset.woff2'] },
          { weight: 700, style: 'normal', src: ['./src/assets/fonts/Pretendard-Bold.subset.woff2'] }
        ]
      }
    }
  ]
});
