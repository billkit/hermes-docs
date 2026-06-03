# 常用配置项

## 终端配置

```yaml
terminal:
  timeout: 180
  backend: local  # 或 docker
  docker_image: nikolaik/python-nodejs:python3.11-nodejs20
```

## 浏览器配置

```yaml
browser:
  inactivity_timeout: 120
  command_timeout: 30
  engine: auto
```

## 显示配置

```yaml
display:
  compact: false
  personality: helpful
  streaming: true
  show_cost: false
```

[← 返回首页](./)
