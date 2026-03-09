// import type { Config } from 'tailwindcss'
import commonConfig from './tailwind-common-config.ts'

const config = {
  // tree-shaking:Tailwind 会根据你指定的文件路径扫描 HTML、JS、TSX 等文件，以便提取出你使用的 CSS 类。
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './context/**/*.{js,ts,jsx,tsx}',
  ],
  ...commonConfig,
}

export default config
