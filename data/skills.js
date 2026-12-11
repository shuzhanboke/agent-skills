/**
 * 技能目录 —— 唯一数据源
 *
 * 本文件同时被 index.html（静态展示站）加载：
 *   <script src="data/skills.js"></script>
 * 使用 window.SKILLS_DATA，避免 fetch 本地 JSON 在 file:// 下被 CORS 拦截。
 *
 * 与 personal-blog/lib/skills.ts 是镜像关系；两边新增/修改技能时要同步更新。
 */
window.SKILLS_DATA = {
  updated: '2026-12-11',
  source: 'DeepSeek Harness 会话中可用的 skill 目录',
  categories: [
    {
      id: 'apifox',
      name: 'Apifox 相关',
      subtitle: '接口协作 · 自动化测试 · API 生命周期',
      accent: '#ff8a4c',
      skills: [
        {
          name: 'apifox-branch',
          desc: 'Apifox 分支协作：普通分支、迭代分支、AI 分支、pick-to、merge、merge-request、保护分支、AI 写入权限与分支资源变更流程。',
          keywords: ['分支', 'pick-to', 'merge', 'AI 分支', '保护分支'],
        },
        {
          name: 'apifox-cli',
          desc: '通过 Apifox CLI 管理项目资源：运行接口自动化测试与测试套件，查询/创建/更新/删除接口、环境、Schema、Mock、分支等，导入导出 API 文档，查看测试报告，管理 Runner、定时任务与通知等 CI/CD 配置。',
          keywords: ['CLI', '资源管理', 'Runner', 'CI/CD'],
        },
        {
          name: 'apifox-cli-checkup',
          desc: 'Apifox CLI 使用检查与版本确认：命令成功但页面没看到、创建后 list/get 找不到、测试运行失败、报告缺失、agentHints/help/实际行为不一致，或怀疑本机 CLI 版本不是最新时使用。',
          keywords: ['排错', '版本确认', '检查'],
        },
        {
          name: 'apifox-import-export',
          desc: 'Apifox 导入导出与质量门禁：导入 OpenAPI/Postman/Apifox 原生格式，导出 OpenAPI/HTML/Markdown/Postman/Apifox 原生格式；导入前校验 spec 完整性、tags 分组、schema/body 覆盖率，导入后验证计数、模块与资源可见性。',
          keywords: ['OpenAPI', 'Postman', '导入导出', '质量门禁'],
        },
        {
          name: 'apifox-test-automation',
          desc: 'Apifox 自动化测试执行、套件与 CI：test-suite、scheduled-task、runner、apifox run、执行参数、迭代数据、报告上传与 CI 回归。',
          keywords: ['测试套件', 'runner', '定时任务', 'CI'],
        },
        {
          name: 'apifox-test-case',
          desc: 'Apifox 接口测试用例与测试数据：test-case 与 test-data 的查询、创建、更新、删除、分类和运行；处理测试步骤、断言、提取变量、前后置处理器、数据集，以及「CLI 创建后前端测试步骤无法展示」等问题。',
          keywords: ['测试用例', '断言', '数据集', '前后置'],
        },
        {
          name: 'apifox-test-scenario',
          desc: 'Apifox 测试场景建模：test-scenario 的查询、创建、更新、删除和运行；导入接口、单接口用例或其它场景步骤；添加场景引用步骤；复杂步骤编排、接口/条件/循环/等待/脚本/数据库等步骤衔接、前后置操作、变量引用、断言、提取器与场景调试。',
          keywords: ['测试场景', '步骤编排', '循环', '脚本'],
        },
        {
          name: 'apifox-workflow-api-lifecycle',
          desc: 'Apifox API 生命周期工作流：从需求到接口设计、Schema、环境、Mock、测试用例、文档导出/发布与分支合并。用户要「创建一组 API 并补齐测试/Mock/文档」时使用。',
          keywords: ['生命周期', 'Mock', '文档', '工作流'],
        },
      ],
    },
    {
      id: 'ai-cli',
      name: 'AI CLI 调用',
      subtitle: '非交互执行 · 脚本管道 · 结构化输出',
      accent: '#7c5cff',
      skills: [
        {
          name: 'codex-cli-calling',
          desc: '从终端直接调用 Codex 而不进入交互式 TUI：一次性任务、仓库编辑、shell 脚本、stdin 管道、CI/自动化、结构化 JSON 输出或非交互会话恢复。覆盖 codex exec、工作目录与沙箱选择、输出捕获、JSONL/schema 输出。',
          keywords: ['Codex', 'codex exec', 'JSONL', '自动化'],
        },
        {
          name: 'grok-cli-calling',
          desc: '从命令行直接调用 Grok CLI 而不进入交互式 TUI：一次性快速查询、脚本/管道、非交互任务执行、结构化 JSON 输出或恢复会话。覆盖 grok -p/--single、--output-format、--json-schema、-m、-c/--continue 与 agent、sessions、mcp 等子命令。',
          keywords: ['Grok', 'single', 'json-schema', 'subcommands'],
        },
        {
          name: 'hermes-cli-calling',
          desc: '从命令行直接调用 Hermes Agent 而不进入交互式 TUI：一次性查询、脚本/管道、非交互执行。覆盖 hermes chat -q / hermes -z、-Q、--max-turns、-t、-s、-m、--image、--yolo、-c/--resume，以及 cron、send、proxy、acp 等非交互界面。',
          keywords: ['Hermes', 'hermes -z', 'cron', 'acp'],
        },
        {
          name: 'kimi-cli-calling',
          desc: '从命令行直接调用 Kimi Code CLI 而不进入交互式 TUI：一次性任务、脚本/管道、非交互执行。覆盖 kimi -p、--output-format、-m、-c/--session resume、--skills-dir/--agent/--add-dir/--plan，以及 acp、web、export、login、doctor、vis、upgrade 子命令。',
          keywords: ['Kimi', 'kimi -p', 'session resume', 'acp'],
        },
      ],
    },
    {
      id: 'memory',
      name: '记忆 / 知识管理',
      subtitle: '召回 · 整理 · 固化 · 配置',
      accent: '#2dd4bf',
      skills: [
        {
          name: 'memory-config',
          desc: '诊断与配置 MemSearch 记忆行为：插件摘要、PROJECT.md/USER.md 维护、记忆目录、索引健康、provider 路由、prompt 文件与迁移兼容问题。',
          keywords: ['MemSearch', '配置', '索引', 'provider'],
        },
        {
          name: 'memory-consolidate',
          desc: '梳理/合并/去重/整理已累积的 dsh-memory-evolve 记忆（全局长期记忆、用户档案、项目关键事实）：保留最新、相似条目合并、字面去重、冲突消解、项目本地归档、陈旧状态清理与跨轨迁移，全部基于归档可回滚。',
          keywords: ['去重', '合并', '归档', '冲突消解'],
        },
        {
          name: 'memory-recall',
          desc: '搜索 MemSearch 持久记忆，召回与当前问题相关的历史上下文；当问题可能受益于过去会话、决策或本项目工作成果时使用。',
          keywords: ['召回', '历史上下文', '语义搜索'],
        },
        {
          name: 'memory-to-skill',
          desc: '把 MemSearch 记忆里的工作流提炼成可复用的 skill：从刚做过的工作或过往经历中创建/提取/蒸馏 skill，评审候选、安装蒸馏结果，或「把这套流程变成 skill」。',
          keywords: ['蒸馏', 'skill 生成', '工作流复用'],
        },
      ],
    },
    {
      id: 'office',
      name: 'Office 文档',
      subtitle: 'Word · PowerPoint · Excel · PDF',
      accent: '#38bdf8',
      skills: [
        {
          name: 'office',
          desc: '创建或编辑 Office 文件，检查 Office 文件与 PDF；在渲染、转换或重新计算前加载本 skill，以启用 office_render、office_convert 和 office_recalculate 后续步骤。',
          keywords: ['Office', 'PDF', '渲染', '转换'],
        },
        {
          name: 'office-docx',
          desc: '创建、读取、编辑与校验 Word 文档（.docx）。',
          keywords: ['Word', 'docx', '校验'],
        },
        {
          name: 'office-pptx',
          desc: '创建、读取、编辑与校验 PowerPoint 演示文稿（.pptx）。',
          keywords: ['PowerPoint', 'pptx', '幻灯片'],
        },
        {
          name: 'office-xlsx',
          desc: '读取、创建、编辑与校验 Excel 工作簿、数据与公式（.xlsx）。',
          keywords: ['Excel', 'xlsx', '公式'],
        },
      ],
    },
    {
      id: 'system',
      name: '系统 / 工具 / 其他',
      subtitle: '沙箱诊断 · 自身文档 · 外部材料读取',
      accent: '#fbbf24',
      skills: [
        {
          name: 'diagnose-windows-sandbox-acl',
          desc: 'Windows 上遇到意料之外的 DSH 沙箱访问拒绝时使用：工作区写入或列目录失败、本应可读的路径读不了。一条内置命令检查该路径及其所有祖先目录，并在同一次运行中修复它证实的 ACL 问题；预期内的隔离拒绝无需修复。',
          keywords: ['Windows', 'ACL', '沙箱', '权限'],
        },
        {
          name: 'dsh-doc',
          desc: '查询 DeepSeek Harness（DSH）自身的事实：某项功能、设置、插件、agent 预设、工具或 Cordis API 如何工作；设计/审查/构建/安装/启用/调试 DSH 插件、bundle、MCP 连接、agent 预设、插件图标或详情页、工具定义或 skill；升级插件/配置到新 DSH 版本。加载本身不授予改文件或配置的权限。',
          keywords: ['DSH', '插件', 'MCP', '文档'],
        },
        {
          name: 'envoy',
          desc: '读取宿主自己拿不到的材料：音视频字幕与画面帧、PDF 与 Office 文档、图片帖、需要滚动/登录的页面、没有 gh/git 时的 GitHub 仓库/树/blob/commit/pull/issue 链接、普通 fetch 会被截断的文章，以及需要保留以便后续 expand/search/replay 的读取。先用普通 fetch，被阻断/截断/空壳时才调用 Envoy。',
          keywords: ['Envoy', '音视频', 'PDF', 'GitHub'],
        },
      ],
    },
  ],
}
