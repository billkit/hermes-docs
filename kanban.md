# Kanban 多智能体任务编排

Kanban 是 Hermes 的**多智能体任务编排系统**，适合复杂、多步骤、需要多个"角色"协作的任务。

## 什么时候用 Kanban？

- 需要**多个不同角色**协作（调研 + 分析 + 写作）
- 任务**较长或重要**，需要存活于重启/崩溃
- 你希望**随时介入**查看或干预进度
- 多个子任务可以**并行**跑
- 需要**审计记录**

> 如果只是一个小任务，直接用 `delegate_task` 子代理或让我做就行。

## 标准角色列表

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

## 工作流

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

## 常用 CLI 命令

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

## 任务依赖关系

创建任务时可以指定父任务，子任务会在所有父任务完成后自动启动：

```bash
hermes kanban create "综合分析" --assignee analyst \
    --parent <T1_id> --parent <T2_id>
```

## 任务状态流转

```
created → ready → working → done
          ↓         ↓
         todo     blocked (等待人工)
                   ↓
                ready (unblock 后)
```

[← 返回首页](./)
