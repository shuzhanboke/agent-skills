/**
 * 技能与 MCP 工具目录 —— 唯一数据源
 *
 * 本文件同时被 index.html（静态展示站）加载：
 *   <script src="data/skills.js"></script>
 * 使用 window.SKILLS_DATA，避免 fetch 本地 JSON 在 file:// 下被 CORS 拦截。
 *
 * 只收录门户与独立站（hub / ai / embodied / astock / aigc）开发、部署、排障
 * 过程中实际用到的 skill 和 MCP 工具。与 personal-blog/lib/skills.ts 是镜像关系，
 * 两边新增或修改条目时要同步更新。
 */
window.SKILLS_DATA = {
  updated: '2026-12-11',
  source: '门户与独立站开发过程中实际用到的 skill 与 MCP 工具',
  categories: [
    {
      id: 'skills',
      name: 'Skills',
      subtitle: '实际用到的技能 · 任务指令',
      accent: '#ff8a4c',
      skills: [
        {
          name: 'new-site-onboard',
          desc: '新站点上线并接入门户：路线判断（独立仓库 vs 门户内页面）、本地生产构建验收、GitHub/Vercel project、Cloudflare 灰云 CNAME、lib/sites.config.ts 注册、门户入口页、8 项上线探针与文档同步。自带 verify-deploy / verify-static / verify-static-browser 脚本。',
          keywords: ['独立站', '上线', 'Vercel', 'Cloudflare', '部署探针'],
        },
        {
          name: 'dsh-doc',
          desc: '查询 DSH 自身事实与排障：插件、bundle、MCP 连接、agent 预设、skill、工具定义与 Cordis API；安装/启用/调试插件与配置型 bundle（如 PicassoWeb 的 dsh-picassoweb-bundle）。加载本身不授予改文件或配置的权限。',
          keywords: ['DSH', '插件', 'bundle', 'MCP 配置'],
        },
        {
          name: 'envoy',
          desc: '读取宿主自己拿不到的材料：音视频字幕与画面帧、PDF 与 Office 文档、图片帖、需要滚动或登录的页面、没有 gh/git 时的 GitHub 链接、被截断的文章；先用普通 fetch，被阻断时才调用。',
          keywords: ['外部材料', 'PDF', 'GitHub', '登录墙'],
        },
        {
          name: 'diagnose-windows-sandbox-acl',
          desc: 'Windows 上遇到意料之外的 DSH 沙箱访问拒绝时使用：工作区写入或列目录失败、本应可读的路径读不了。一条命令检查路径及所有祖先目录并修复证实的 ACL 问题；预期内的隔离拒绝无需修复。',
          keywords: ['Windows', 'ACL', '沙箱', '权限'],
        },
        {
          name: 'memory-recall',
          desc: '搜索 MemSearch 持久记忆，召回与当前问题相关的历史上下文；用于追溯过去会话里的站点决策、踩坑与开发记录，避免重复排查。',
          keywords: ['记忆', '历史上下文', '语义搜索'],
        },
      ],
    },
    {
      id: 'picassoweb',
      name: 'MCP · PicassoWeb',
      subtitle: '设计提取 · 截图 · 复刻比对',
      accent: '#7c5cff',
      skills: [
        {
          name: 'analyze_site',
          desc: '在 Chromium 打开网站，提取计算后的配色、字体、CSS 变量、间距/圆角/阴影与可复用组件家族。',
          keywords: ['设计系统', '配色', '字体', 'CSS 变量'],
        },
        {
          name: 'analyze_html',
          desc: '渲染给定 HTML/CSS 并提取同一套设计系统数据；用于离线页面、生成标记与复刻稿的检查。',
          keywords: ['HTML', '离线渲染', '设计系统'],
        },
        {
          name: 'inspect_component',
          desc: '按 CSS 选择器、可访问角色/名称或文本定位元素，返回计算样式、命中的级联规则、CSS 变量、盒模型与实际使用的平台字体。',
          keywords: ['元素检查', '计算样式', '盒模型'],
        },
        {
          name: 'extract_layout',
          desc: '广度优先布局树：区块标签、滚动容器、sticky/fixed、层叠上下文、裁剪矩形与 grid/flex 细节。',
          keywords: ['布局树', 'sticky', 'grid', 'flex'],
        },
        {
          name: 'extract_responsive',
          desc: '分析 @media 断点并在多个视口宽度下输出布局树与截图，用于核对移动端与桌面端适配。',
          keywords: ['响应式', '断点', '视口'],
        },
        {
          name: 'extract_assets',
          desc: '下载页面真实使用的图片、背景图、内联 SVG 图标、视频、favicon 与字体，附 manifest 映射原始 URL。',
          keywords: ['资源下载', 'SVG', '字体', 'manifest'],
        },
        {
          name: 'extract_animations',
          desc: '静态动效普查：@keyframes、数值时长与缓动、Web Animations 清单、hover/focus 过渡目标，附可直接粘贴的 CSS。',
          keywords: ['动画', 'keyframes', 'WAAPI'],
        },
        {
          name: 'capture_screenshot',
          desc: '打开网站并截图：视口、整页或单个元素，可保存到磁盘。改 CSS 后肉眼验证的主要手段。',
          keywords: ['截图', '整页', '元素'],
        },
        {
          name: 'capture_interactions',
          desc: '查找并操作汉堡菜单、下拉、模态框、标签页、手风琴等触发器，捕获展开后才出现的 UI 与截图。',
          keywords: ['交互', '菜单', '模态框'],
        },
        {
          name: 'capture_motion',
          desc: '按时间采样帧序列，配合 Web Animations 清单与逐帧 transform/opacity 曲线，捕获 JS 驱动的运动。',
          keywords: ['动效', '帧序列', 'JS 动画'],
        },
        {
          name: 'clone_section',
          desc: '复制单个区块：清洗后的 HTML、作用域 CSS、依赖的 @keyframes/@font-face、本地化资源与截图。',
          keywords: ['区块复制', '作用域 CSS', '资源本地化'],
        },
        {
          name: 'create_replication_kit',
          desc: '一次性生成复刻包：桌面/移动截图、下载资源与 manifest、design.json、layout.json、animations.json 与 REPLICATE.md。',
          keywords: ['复刻包', 'design.json', 'REPLICATE.md'],
        },
        {
          name: 'compare_replica',
          desc: '原站与复刻站逐像素（抗锯齿容忍）对比，归因到最差区域的元素与计算样式差异，也可自测噪声基线。',
          keywords: ['像素对比', '归因', '视觉回归'],
        },
        {
          name: 'crawl_site',
          desc: '同域 BFS 爬取并合并成站点级设计系统：共享/独有颜色字体、页面清单与区块大纲，输出每页 JSON 与截图。',
          keywords: ['站点爬取', '设计系统', 'SITE.md'],
        },
      ],
    },
    {
      id: 'envoy-mcp',
      name: 'MCP · Envoy',
      subtitle: '外部材料读取 · 证据保留',
      accent: '#2dd4bf',
      skills: [
        {
          name: 'envoy_read',
          desc: 'Route first：普通 fetch 能读完就不用；被截断、需要 JS/登录、是音视频/PDF/Office、或读取必须保留供后续检索时才调用。返回带来源定位的证据与覆盖缺口。',
          keywords: ['读取', 'PDF', '音视频', 'GitHub'],
        },
        {
          name: 'envoy_expand',
          desc: '按 coverage.next_offset 续读同一份已保留材料，不重复已返回范围。',
          keywords: ['续读', 'coverage', '分页'],
        },
        {
          name: 'envoy_search',
          desc: '在已读材料内按目标检索段落，保留来源 locator，跳过已返回结果。',
          keywords: ['材料内检索', 'locator'],
        },
        {
          name: 'envoy_observe',
          desc: '对来源链接图片提交一条宿主观察，保持 material_id / resource_id / source_block_id 与原会话的证据链。',
          keywords: ['图片观察', '证据链'],
        },
        {
          name: 'envoy_auth',
          desc: '遇到登录墙时打开站点登录页（或导入用户本地浏览器会话），用户自行输入凭据；随后验证原链接是否可达。',
          keywords: ['登录墙', '会话导入', '验证'],
        },
      ],
    },
    {
      id: 'craft-mcp',
      name: 'MCP · Craft Anything',
      subtitle: '目标剖析 · 逆向 · 复刻验收',
      accent: '#38bdf8',
      skills: [
        {
          name: 'core_target_open',
          desc: '打开文件或目录为活动目标并自动识别格式；原始机器码可指定架构与入口地址。',
          keywords: ['目标', '格式识别', 'raw-binary'],
        },
        {
          name: 'core_target_triage',
          desc: '用大白话说明文件是什么：格式、系统、架构、语言/工具链线索（Go、Rust、.NET、Electron、Flutter 等）与下一步工具。',
          keywords: ['triaging', '工具链', '格式'],
        },
        {
          name: 'core_overview_show',
          desc: '一页式程序概览：架构、入口、分段、函数/字符串/导入/导出计数、依赖库、加固与工具链线索。',
          keywords: ['概览', '架构', '统计'],
        },
        {
          name: 'core_feature_find',
          desc: '字面文本 → 匹配的字符串、函数和导入 → 使用它的代码 → 相关函数；按界面文案反查实现。',
          keywords: ['文本追踪', '反查', '代码定位'],
        },
        {
          name: 'core_text_read',
          desc: '按行分页读取脚本文本、Markdown、设置或日志，支持 UTF-8 与带 BOM 的 UTF-16。',
          keywords: ['文本读取', '分页', '日志'],
        },
        {
          name: 'core_archive_show',
          desc: 'ZIP/APK/IPA/JAR/ASAR/目录的内容寻址清单：每个文件大小、角色与 sha256，校验 CRC 与完整性哈希，可打开嵌套归档。',
          keywords: ['归档清单', 'sha256', '完整性'],
        },
        {
          name: 'native_function_study',
          desc: '单个函数的一站式档案：事实、伪 C、汇编、基本块、调用者/被调用者、引用字符串、API 边界与寄存器值流。',
          keywords: ['函数剖析', '伪 C', '汇编'],
        },
        {
          name: 'rebuild_check',
          desc: '让正在运行的构建与原站做同款检查：各宽度视觉差异、构建是否通过、机制清单与署名，供复刻迭代前自查。',
          keywords: ['复刻验收', '视觉差异', '构建检查'],
        },
      ],
    },
  ],
}
