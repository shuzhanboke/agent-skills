# Agent Skills 技能目录

> 把编程过程中用到的 skill 按类型分组整理，作为一份可长期维护的清单与展示站。
>
> 在线展示：<https://hub.shuzhan.one/skills> · GitHub：<https://github.com/shuzhanboke/agent-skills>

## 这个仓库是什么

DSH（DeepSeek Harness）会话里可用的 skill 是一份系统注入的目录：名称 + 用途说明。
本项目把它固化成一份**唯一数据源**，并提供两处展示：

| 文件 | 作用 |
|------|------|
| `data/skills.js` | 唯一数据源（`window.SKILLS_DATA`），静态站直接读取 |
| `index.html` | 零依赖静态展示站，双击即可打开；支持按类型筛选与关键词搜索 |
| `README.md` | 仓库首页的分组清单（本文件） |

镜像：`personal-blog/lib/skills.ts` 与 `personal-blog/app/skills/page.tsx`，
门户 `/skills` 页面从那里读取。**新增或修改 skill 时两边都要更新。**

## 分组清单

### 1. Apifox 相关（8）

| Skill | 用途 |
|-------|------|
| `apifox-branch` | 分支协作：普通/迭代/AI 分支、pick-to、merge、保护分支、AI 写入权限 |
| `apifox-cli` | 通过 CLI 管理接口、环境、Schema、Mock、分支、Runner 等项目资源 |
| `apifox-cli-checkup` | CLI 检查与版本确认：命令成功但页面没看到、报告缺失等 |
| `apifox-import-export` | OpenAPI/Postman/Apifox 导入导出与质量门禁 |
| `apifox-test-automation` | 测试套件、scheduled-task、runner、apifox run、CI 回归 |
| `apifox-test-case` | 接口测试用例与测试数据：步骤、断言、变量、前后置 |
| `apifox-test-scenario` | 测试场景建模：复杂步骤编排、条件/循环/脚本/数据库 |
| `apifox-workflow-api-lifecycle` | API 生命周期：需求→设计→Schema→Mock→测试→文档→合并 |

### 2. AI CLI 调用（4）

| Skill | 用途 |
|-------|------|
| `codex-cli-calling` | 命令行直接调用 Codex（非交互、脚本/管道、JSON 输出） |
| `grok-cli-calling` | 命令行直接调用 Grok（一次性查询、脚本、`--json-schema`） |
| `hermes-cli-calling` | 命令行直接调用 Hermes Agent（非交互、定时任务） |
| `kimi-cli-calling` | 命令行直接调用 Kimi Code CLI（非交互、会话恢复） |

### 3. 记忆 / 知识管理（4）

| Skill | 用途 |
|-------|------|
| `memory-config` | 诊断配置 MemSearch 记忆行为（索引、provider、prompt、迁移） |
| `memory-consolidate` | 梳理/合并/去重/整理 dsh-memory-evolve 记忆条目 |
| `memory-recall` | 搜索 MemSearch 持久记忆，召回相关历史上下文 |
| `memory-to-skill` | 把记忆中的工作流提炼成可复用 skill |

### 4. Office 文档（4）

| Skill | 用途 |
|-------|------|
| `office` | 创建/编辑 Office 文件、检查 Office 与 PDF（渲染/转换前置） |
| `office-docx` | 创建、读取、编辑、校验 Word 文档（.docx） |
| `office-pptx` | 创建、读取、编辑、校验 PowerPoint（.pptx） |
| `office-xlsx` | 读取、创建、编辑、校验 Excel 工作簿（.xlsx） |

### 5. 系统 / 工具 / 其他（3）

| Skill | 用途 |
|-------|------|
| `diagnose-windows-sandbox-acl` | Windows DSH 沙箱访问被拒时的 ACL 诊断与修复 |
| `dsh-doc` | 查询 DSH 自身的机制、插件、MCP、工具定义等 |
| `envoy` | 读取宿主拿不到的材料（音视频、PDF、需登录页面、GitHub 链接等） |

**共 23 个 skill，5 个类型。**

## 本地预览

```powershell
cd D:\ai\自制ai应用\网站集成\agent-skills
# 直接双击 index.html，或起个静态服务器：
npx serve .
```

## 维护

1. 在 `data/skills.js` 里改/加 skill（保持 `categories[].skills[]` 结构）。
2. 同步 `personal-blog/lib/skills.ts` 与门户 `/skills` 页面。
3. 提交并推送；门户站 push 后自动部署，`/skills` 即刻生效。
4. 本仓库可作为 GitHub Pages 来源单独托管；当前展示入口走门户 `/skills`。
