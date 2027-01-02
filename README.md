# DSH 持续验收

为 DeepSeek Harness 添加「持续验收」开关。开启后，插件在当前轮结束前检查交付结果，把遗漏项送回同一轮继续处理；支持可视化选择独立验收模型与档位，并提供安全的手动 Git 快照回滚。

Persistent in-turn verification for DeepSeek Harness with visual reviewer model selection (persistent across restarts), instant `Ctrl+Enter` interrupt-and-steer, and safe manual Git snapshot/rollback under isolated `refs/dsh-persist/*` refs (never auto-rollbacks).

## v3.8.0 · 验收模型选择 UI 与安全 Git 快照回滚

- **验收模型选择 UI（持久化）**：统一滑块面板底部新增 `验收 · 跟随主模型 (自动降档) ›` 入口，子面板内置推理档位条（`自动 / off / low / high / max`）、一键恢复 `跟随主模型` 以及现有模型组列表；**任务运行中也可切换验收模型**，配置写入 `review-config.json` 重启保留，`/persist review auto` 还原并清理配置。
- **左上角工作区回滚键（替代原 ⚡ 低档位按钮）**：采用带绿点状态提示的历史时钟图标（与右上角 `↺` 恢复默认档位清晰区分）。点开「工作区回滚」子面板即可：
  - 一键 `保存快照`（临时 `GIT_INDEX_FILE` + 隔离引用 `refs/dsh-persist/*`，**绝不触碰当前分支、`HEAD`、真实暂存区、`stash` 或 `.gitignore` 文件**，自动保留最新 12 个快照）；
  - 可选 `启动前自动存档（不自动回滚）` 开关（默认关，写入 `rollback-config.json`）；
  - 点任意快照需**二次确认**后才回滚，且**回滚前自动先备份当前状态**（可随时撤回回滚）；
  - 非 Git 目录自动友好提示禁用；任务运行中允许存档但禁止回滚；内置防路径穿越和非法 ref 校验，Windows 上自动回退查找 DSH 自带 `niugit`。
- **完整保留 v3.7.0 能力**：`off` → `low` 自动降档与缓存、精简工具输出与清单上限（8/10）、不隐藏原生队列条的 `⚡插话` / `Ctrl+Enter`（macOS `⌘+Return`）立即打断插话、零阻塞图片摘要、慢请求拥堵提示。
- **绝不自动回滚**：插件不会在验收失败或异常时擅自回滚本地文件或 Git 状态。

公开包名沿用 `dsh-persistent-repair`。如果之前安装了本地测试版 `dsh-persistent-control`、`dsh-persistent-action` 或 `dsh-persistent-verify`，请先停用旧版，避免重复运行。

## 安装

需要支持 Cordis 插件、会话事件和模型调用的 DeepSeek Harness。使用 DSH CLI 安装桌面配置下的插件：

```sh
# 从 GitHub 安装
dsh plugin --profile desktop add github:Max1ne-Caulfield/dsh-persistent-repair

# 或从 npm 安装（发布到 npmjs 后）
dsh plugin --profile desktop add dsh-persistent-repair
```

也可以从 [Releases](https://github.com/Max1ne-Caulfield/dsh-persistent-repair/releases) 下载 `dsh-persistent-repair-3.8.0.tgz`。安装前先结束或暂停运行中的任务，避免重载时中断。

## 使用

1. 如果当前会话有活动的旧目标，先暂停它。
2. 点击输入框旁的模型/推理强度胶囊，向右拉到 **Persistent** 开启持续模式；草稿开头出现 `【持续模式】` 后，写下任务和可验证的完成标准并发送。
3. **切换验收模型**：打开面板 → 点底部 `验收 · ... ›` → 选档位和模型（无需停任务）。也可用命令 `/persist review <provider> <model> [auto|off|low|high|max|default]` 或 `/persist review auto`。
4. **手动快照与回滚**：打开面板 → 点左上角时钟图标（有快照时右上角亮绿点）→ `保存快照` 或点选快照二次确认回滚。也可用命令 `/persist snap [status | create [备注] | restore <id> | auto <on|off>]`。
5. **立即打断并插话**：任务运行中在输入框输入新指令，点 `⚡插话` 或按 `Ctrl+Enter`（macOS `⌘+Return`）。
6. **关闭持续模式**：点运行中的 `关闭持续` 按钮，或发送 `/persist off`。

## 与催更式插件及原生 Goal 的区别

市面上的持续/目标插件多为「一轮结束 → 外部催下一轮」。本插件在同一轮内验收：当前轮结束前对照交付清单检查证据，未达标就把遗漏项送回同一轮继续处理，不创建新的目标轮次。修复失败时要求换方法；有新证据（包括新的报错）立即继续、退避清零；只有连续没有新证据时才逐步延长等待。同一会话有活动的原生 `/goal` 时自动让位。

## 费用与隐私

**持续任务可能长时间消耗额度。** 建议在面板中指定便宜/快速的轻量验收模型或保持自动 `off → low` 降档。插件会向验收模型发送任务文本、必要上下文、答复和精简后的工具参数与输出；内置脱敏仅覆盖常见格式，请避免在敏感密钥场景下开启。本地配置（`review-config.json`、`rollback-config.json`）及 `review.log` 均不随包发布。

## 开发与测试

```sh
npm test
npm pack --dry-run
```

## 更新日志

### v3.8.0（2027-01-02）

- 新增可视化验收模型与档位选择子面板，配置持久化到 `review-config.json`（运行中可切换）。
- 将面板左上角原 ⚡ 低档位按钮替换为带状态绿点的工作区回滚键，支持隔离 Git 快照（`refs/dsh-persist/*`）、回滚前自动备份、二次确认、可选启动前自动存档（默认关、绝不自动回滚）与非 Git 目录友好保护。
- 公开包移除 `"private": true` 并补充 npm 发布配置，更新 `test/host.test.js` 对齐 `host-3.8.0.js`。

### v3.7.0（2027-01-02）

验收自动降档（`off` → `low` 并缓存）、支持独立轻量验收模型（`/persist review`）、限制规划清单数量并精简工具证据、新增不隐藏原生队列条的 `Ctrl+Enter` / `⚡插话` 立即打断插话、优化图片哈希开销并增加慢请求拥堵提示（不含工作区自动回滚）。

### v3.6.0（2027-01-02）

升级到统一滑块 UI 与实时关闭（`/persist off`），加固防空转、误判只读/阻塞、低信号过滤、只读命令误判修改、原生 `/goal` 让位与 `client.js` 空草稿保护，并放开调工具时的 1～2 句简短进展说明。

### v3.2（2027-01-01）

修复真实任务中的重复汇报空转，按新增工具证据判断进展并区分截图与纯文字证据。

## 许可证

[MIT](LICENSE) · 独立社区插件，与 DeepSeek 和 OpenAI 无官方隶属关系。
