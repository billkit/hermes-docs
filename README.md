# Hermes 使用方法文档

> AI 助手 Hermes 的完整使用指南

🔗 **在线文档**: [https://your-username.github.io/hermes-docs](https://your-username.github.io/hermes-docs)

## 📋 目录

- [安装配置](#安装配置)
- [基础用法](#基础用法)
- [工具集](#工具集)
- [模型配置](#模型配置)
- [高级功能](#高级功能)
  - [1. 技能系统 (Skills)](#1-技能系统-skills)
  - [2. 子代理 (Delegation)](#2-子代理-delegation)
  - [3. 定时任务 (Cron)](#3-定时任务-cron)
  - [4. 记忆系统](#4-记忆系统)
  - [5. Web UI](#5-web-ui)
  - [6. Kanban 多智能体任务编排](#6-kanban-多智能体任务编排)

---

## 📦 安装配置

### 1. 安装 Hermes

```bash
pip install hermes-agent
```

### 2. 初始化配置

```bash
hermes setup
```

### 3. 配置文件位置

- Linux/macOS: `~/.hermes/config.yaml`
- Windows: `%USERPROFILE%\.hermes\config.yaml`

---

## 🎯 基础用法

### 启动交互式会话

```bash
hermes
```

### 执行单个命令

```bash
hermes -c "你的指令"
```

### 常用命令

| 命令 | 说明 |
|------|------|
| `hermes` | 启动交互式 TUI 会话 |
| `hermes -c "..."` | 执行单条命令 |
| `hermes config set ...` | 修改配置 |
| `hermes skills list` | 列出可用技能 |
| `hermes tools` | 列出可用工具 |

---

## 🛠️ 工具集

### 核心工具

- **terminal** - 执行终端命令
- **file** - 文件读写操作
- **web** - 网页搜索和提取
- **browser** - 浏览器自动化
- **code_execution** - 代码执行
- **vision** - 图像分析
- **memory** - 持久化记忆

### 启用/禁用工具集

在 `config.yaml` 中配置：

```yaml
toolsets:
  - hermes-cli
  - web
  - browser
  - file
  - terminal
```

---

## 🤖 模型配置

### 配置自定义 Provider

```yaml
# config.yaml 示例
model:
  default: glm-5
  provider: custom:freellm

providers:
  freellm:
    api_key: your-api-key
    base_url: http://your-api-endpoint/v1
    default_model: glm-4.7-flash

fallback_providers:
  - custom:backup-provider
```

### 支持的 Provider 类型

- `openai` - OpenAI API
- `anthropic` - Claude API
- `custom` - 自定义 OpenAI 兼容 API
- `openrouter` - OpenRouter
- `bedrock` - AWS Bedrock

> 💡 **提示**：使用 `custom:` 前缀可以配置任何 OpenAI 兼容的 API 服务。

---

## ⚡ 高级功能

### 1. 技能系统 (Skills)

技能是可复用的工作流和知识库：

```bash
# 列出可用技能
hermes skills list

# 查看技能详情
hermes skills view skill-name
```

### 2. 子代理 (Delegation)

将任务分配给子代理并行处理：

```yaml
delegation:
  max_concurrent_children: 3
  child_timeout_seconds: 600
```

### 3. 定时任务 (Cron)

```bash
hermes cron create "0 9 * * *" "发送每日报告"
```

### 4. 记忆系统

Hermes 会自动保存重要信息到长期记忆：
- 用户偏好设置
- 项目配置信息
- 环境细节

### 5. Web UI

启动 Web 界面：

```bash
hermes-web-ui
```

默认访问地址：http://localhost:8648

---

## 📋 Kanban 多智能体任务编排

Kanban 是 Hermes 的**多智能体任务编排系统**，适合复杂、多步骤、需要多个"角色"协作的任务。

### 什么时候用 Kanban？

- 需要**多个不同角色**协作（调研 + 分析 + 写作）
- 任务**较长或重要**，需要存活于重启/崩溃
- 你希望**随时介入**查看或干预进度
- 多个子任务可以**并行**跑
- 需要**审计记录**

> 如果只是一个小任务，直接用 `delegate_task` 子代理或让我做就行。

### 标准角色列表

| 角色 | 做什么 |
|---|---|
| `researcher` | 搜集资料、写调研报告 |
| `dev` | 写代码、跑测试、代码审查 |
| `tester` | 写测试用例、执行测试 |
| `pm` | 写需求、协调进度 |
| `analyst` | 综合多个调研结果、做决策 |
| `writer` | 用用户口吻写文章/文档 |
| `reviewer` | 审查产出、批准或打回 |
| `backend-eng` | 后端开发 |
| `frontend-eng` | 前端开发 |
| `ops` | 部署、脚本、运维 |

### 工作流

**第一步：你说目标**
> 例："帮我调研一下 RouterOS 7.21 的新特性"

**第二步：我拆解任务图，先给你确认**
```
T1  researcher    调研 RouterOS 7.21 新特性
T2  writer        基于调研结果写文档
```

**第三步：确认后创建任务，自动分发**
- 并行任务自动同时启动
- 有依赖关系的任务会自动等待上游完成

**第四步：随时查看进度**
- Web Dashboard：http://localhost:8648
- 命令行：`hermes kanban tail <task_id>`

### 常用 CLI 命令

```bash
# 创建任务
hermes kanban create "标题" --assignee researcher

# 查看任务状态
hermes kanban show <task_id>

# 查看所有活跃任务
hermes kanban list

# 实时跟踪
hermes kanban tail <task_id>

# 阻塞任务（等人工介入）
hermes kanban block <task_id> "原因"

# 取消阻塞（人工回复后继续）
hermes kanban unblock <task_id>

# 重新分配任务给其他角色
hermes kanban reassign <task_id> <new-profile> --reclaim
```

### 任务依赖关系

创建任务时可以指定父任务，子任务会在所有父任务完成后自动启动：

```bash
hermes kanban create "综合分析" --assignee analyst \
    --parent <T1_id> --parent <T2_id>
```

### 任务状态流转

```
created → ready → working → done
          ↓         ↓
         todo     blocked (等待人工)
                   ↓
                ready (unblock 后)
```

---

## 🔧 常用配置项

### 终端配置

```yaml
terminal:
  timeout: 180
  backend: local  # 或 docker
  docker_image: nikolaik/python-nodejs:python3.11-nodejs20
```

### 浏览器配置

```yaml
browser:
  inactivity_timeout: 120
  command_timeout: 30
  engine: auto
```

### 显示配置

```yaml
display:
  compact: false
  personality: helpful
  streaming: true
  show_cost: false
```

---

## ❓ 常见问题

### Q: 如何切换模型？

```bash
hermes config set model.default gpt-4
```

### Q: 如何添加自定义工具集？

在配置文件的 `toolsets` 列表中添加工具集名称。

### Q: 会话历史在哪里查看？

```bash
hermes sessions list
```

### Q: 如何清除记忆？

```bash
hermes memory clear
```

---

## ⚠️ 注意事项

> **警告**：配置文件包含敏感信息（如 API 密钥），请勿将其提交到公共仓库。

---

## 📄 许可证

MIT License
