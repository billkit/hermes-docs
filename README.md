# Hermes 使用方法文档

> AI 助手 Hermes 的完整使用指南

🔗 **在线文档**: [https://your-username.github.io/hermes-docs](https://your-username.github.io/hermes-docs)

## 📋 目录

- [安装配置](#安装配置)
- [基础用法](#基础用法)
- [工具集](#工具集)
- [模型配置](#模型配置)
- [高级功能](#高级功能)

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
