框架 next.js16 react19
状态管理 zustand react-query jotai
ui tailwindcss headlessui floating-ui 自研组件
编辑器 lexical(富文本) monaco(代码)
流程编排 react-flow elkjs
工程化pnpm turbopack oxlint husky
国际化 i18next+自动类型生成
安全 domPurify+csp友好设计
图标 heroicons remixicon
前端监控 sentry react-scan
工具 ahooks es-toolkit/function
网络层 fetch ky xhr orpc

登录 双token
用户第一次登录时 服务器验证用户身份成功后，在响应头里设置 Cookie
Set-Cookie: refresh_token=abcd1234; HttpOnly; Secure; SameSite=Strict; Path=/refresh-token
{ "access_token": "xyz123", "expires_in": 300 } => 前端存到localstorage
/refresh-token 通过 cookie中的refresh_token => 服务器直接通过 cookie 设置新的 Access Token 和 refresh_token

关于package.json
"lint": "eslint --cache --concurrency=auto" --cache:使用缓存，只检查修改过的文件，加快速度 --concurrency=auto:自动根据 CPU 核心数并行运行
"lint:ci": "eslint --cache --concurrency 2" CI 机器 CPU 不稳定，所以限制 2 个并发任务。
"lint:fix": "pnpm lint --fix" 自动修复 ESLint 问题
"lint:quiet": "pnpm lint --quiet" --quiet 忽略 warning 只显示 error
"lint:complexity": "pnpm lint --rule 'complexity: [error, {max: 15}]' --quiet"用的是ESLint的complexity rule,防止写出过于复杂的函数。
"lint:report": "pnpm lint --output-file eslint_report.json --format json" 生成 ESLint 报告文件
"lint:tss": "tsslint --project tsconfig.json" tsslint检查TypeScript 类型使用规范和 API 使用规则

"type-check": "tsc --noEmit" 只检查类型，不生成任何文件
"type-check:tsgo": "tsgo --noEmit" tsgo是一个更快的TypeScript类型检查器，加速 type-check

"prepare": "cd ../ && node -e \"if (process.env.NODE_ENV !== 'production'){process.exit(1)} \" || husky ./web/.husky" 生产环境执行husky
"gen-icons": "node ./scripts/gen-icons.mjs && eslint --fix app/components/base/icons/src/" 生成图标组件并自动修复格式
"gen-doc-paths": "tsx ./scripts/gen-doc-paths.ts" 生成文档路径
"uglify-embed": "node ./bin/uglify-embed" 压缩或处理嵌入资源
"i18n:check": "tsx ./scripts/check-i18n.js" 检查国际化 (i18n) 是否存在问题

"test": "vitest run" 执行一次完整测试
"test:coverage": "vitest run --coverage" 在执行测试的同时生成 测试覆盖率报告
"test:ci": "vitest run --coverage --silent=passed-only" 用于 CI/CD 环境 --silent=passed-only仅显示失败或错误的测试
"test:watch": "vitest --watch" 启动 测试观察模式,适合开发阶段，快速验证修改是否破坏了测试

"preinstall": "npx only-allow pnpm" 确保开发者使用 pnpm 而不是 npm 或 yarn 安装依赖,如果当前安装器不是 pnpm → 报错并阻止安装
"analyze": "next experimental-analyze" 分析打包体积和依赖大小
"knip": "knip" 检查 未使用的 npm 包
