# ATOMIC 账号入口前端

原集微内部账号入口的独立前端工程，包含：

- 云盘登录页；
- 云盘账号申请页；
- 桌面端和移动端响应式布局；
- 字段校验、提交中、成功和通用失败状态；
- 键盘焦点、状态播报和减少动效支持。

![登录页](docs/screenshots/login-desktop.png)

![申请页](docs/screenshots/register-desktop.png)

## 当前边界

当前版本运行在明确标识的演示模式，不连接 LDAP、Nextcloud、邮件或正式账号申请服务。登录会返回统一失败提示；申请会返回中性的“申请已提交”提示，便于评审完整页面状态。

接入生产环境前必须：

1. 用实现 `EntryClient` 接口的正式适配器替换 `createDemoEntryClient()`；
2. 复用现有服务端字段和校验合同，不在前端自行增加长度限制；
3. 保留 CSRF、防暴力破解、认证跳转、自动填充和密码管理器能力；
4. 在非生产环境完成安全、无障碍和 Nextcloud 升级兼容验证。

## 本地运行

需要 Node.js 20.19 或更高版本。

```bash
npm install
npm run dev
```

访问：

- `http://localhost:5173/login.html`
- `http://localhost:5173/register.html`

## 验证

```bash
npm test
npm run build
```

也可以运行完整检查：

```bash
npm run check
```

## 目录

```text
src/
├─ application/   表单控制、字段映射和服务接口
├─ domain/        纯字段校验规则
├─ pages/         登录页与申请页绑定
├─ login.ts       登录页入口
├─ register.ts    申请页入口
└─ styles.css     公司入口页视觉样式
```

## 字段合同

- 登录页保留 Nextcloud 表单字段 `user`、`password`、`remember`；适配层将 `user` 转换成内部 `username`。
- 申请页保留 `uid`、`cn`、`mail`。
- 企业邮箱只接受 `@atomicsh.com`。
- 本项目不定义未经服务端确认的最小或最大长度。

## 设计依据

视觉遵循《原集微 IT 产品 UI 设计标准》和《ATOMIC 账号入口页专项设计规范》。红色主按钮属于账号入口专项例外；若页面加入删除、停用等危险操作，必须重新评审颜色语义。
