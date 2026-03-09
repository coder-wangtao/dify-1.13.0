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
工具 ahooks
网络层 fetch ky xhr

登录 双token
用户第一次登录时 服务器验证用户身份成功后，在响应头里设置 Cookie
Set-Cookie: refresh_token=abcd1234; HttpOnly; Secure; SameSite=Strict; Path=/refresh-token
{ "access_token": "xyz123", "expires_in": 300 } => 前端存到localstorage
/refresh-token 通过 cookie中的refresh_token => 服务器直接通过 cookie 设置新的 Access Token 和 refresh_token
