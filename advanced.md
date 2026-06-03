# 高级功能

## 1. 技能系统 (Skills)

技能是可复用的工作流和知识库：

```bash
# 列出可用技能
hermes skills list

# 查看技能详情
hermes skills view skill-name
```

## 2. 子代理 (Delegation)

将任务分配给子代理并行处理：

```yaml
delegation:
  max_concurrent_children: 3
  child_timeout_seconds: 600
```

## 3. 定时任务 (Cron)

```bash
hermes cron create "0 9 * * *" "发送每日报告"
```

## 4. 记忆系统

Hermes 会自动保存重要信息到长期记忆：
- 用户偏好设置
- 项目配置信息
- 环境细节

## 5. Web UI

启动 Web 界面：

```bash
hermes-web-ui
```

默认访问地址：http://localhost:8648

[← 返回首页](./)
