/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        snow: '#FFFFFF',
        frost: '#F5FAFF',
        ice: '#EAF6FF',
        mist: '#D5E8F5',
        sakura: '#FCE4EC',
        ink: '#526779',
        soft: '#809BB0',
        rose: '#E8A0B4',
        sky: '#9CC8E6',
      },
      fontFamily: {
        sans: [
          'Nunito',
          '"Microsoft JhengHei"',
          '"微軟正黑體"',
          '"Yuanti TC"',
          '"Yuanti SC"',
          '"PingFang TC"',
          '"Noto Sans TC"',
          '"Heiti TC"',
          'system-ui',
          'sans-serif',
        ],
        ja: [
          '"Zen Maru Gothic"',
          '"Hiragino Maru Gothic ProN"',
          '"Yuanti SC"',
          '"Microsoft JhengHei"',
          '"PingFang TC"',
          'sans-serif',
        ],
        round: ['Nunito', '"Zen Maru Gothic"', '"Yuanti SC"', '"Microsoft JhengHei"', 'sans-serif'],
      },
      boxShadow: {
        card: '0 6px 24px -10px rgba(82, 103, 121, 0.22), 0 1px 3px rgba(82, 103, 121, 0.06)',
        soft: '0 2px 10px -4px rgba(82, 103, 121, 0.18)',
      },
      borderRadius: {
        xl2: '1.25rem',
      },
    },
  },
  plugins: [],
}
