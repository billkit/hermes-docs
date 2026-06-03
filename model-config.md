# 模型配置

## 配置自定义 Provider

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

## 支持的 Provider 类型

- `openai` — OpenAI API
- `anthropic` — Claude API
- `custom` — 自定义 OpenAI 兼容 API
- `openrouter` — OpenRouter
- `bedrock` — AWS Bedrock

> **提示**：使用 `custom:` 前缀可以配置任何 OpenAI 兼容的 API 服务。

[← 返回首页](./)
