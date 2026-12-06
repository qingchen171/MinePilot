# PROJECT_STATUS

**项目：MinePilot / Minesweeper Product**  
**状态更新时间：2026-12-06**
**控制文档版本：v1.0 FROZEN**  
**正式游戏代码：Stage 1 core、Stage 2 persistence、Stage 3 Item systems 与 Stage 4 gameplay/economy/persistence compatibility gate 均已完成。Stage 0–4 已由既有 frozen tags 确认 FROZEN / PASS；Stage 5 IN PROGRESS，S5-01 至 S5-08 PASS / CLOSED。Production 保持单一 Stage 4 Runtime/Account authority 与唯一 guarded Save v4 writer。**

**Elio 已于 2026-12-06 明确授予桌面重制 Gate B 产品 PASS。Gate A 三屏视觉 PASS 及 PR #93 窄幅受控越界设计冻结仍有效。原体验的 FAILED 记录保留；最终 Stage 5 产品验收仍未通过，S5-09 NOT CLOSED，Formal Closeout 暂停。Stage 5 IN PROGRESS，Stage 6/7 LOCKED。**

## 当前事实

- 原始产品计划 v0.1：已读取并保留为愿景输入。
- 产品规则审查：完成。
- 61 项产品决策：冻结并编入 Specification 附录 A。
- A-S 技术/范围审查：完成并转化为规格与协议。
- MVP / Future Scope 切割：完成。
- 五份控制文档：完成。
- 交叉审计：PASS，见 `06_Cross_Document_Audit_v1.0.md`。
- Stage 0 / Task S0-01 环境基线审计：产品经理人工验收 PASS（2026-09-04）。
- 正式新项目根目录：`D:\eliogames`。
- `D:\MinePilot` 与 `D:\old_MinePilot`：只读历史参考；不得覆盖，不得直接作为新项目代码基础。
- `D:\saolei`：不存在。
- `D:\eliogames`、`D:\MinePilot`、`D:\old_MinePilot`：审计时均不是 Git 仓库，因此暂无稳定 commit/tag。
- Windows 工具链已核验：Git、Node.js、npm、pnpm、Corepack 与 Edge 可用；常用开发端口无占用。
- Stage 0 / Task S0-02 测试环境兼容性验证：产品经理人工验收 PASS（2026-09-04）。
- Windows 10 原生 Playwright 1.62.1 + Chromium 151 最小兼容性测试通过；单次 1/1 PASS，重复验证 3/3 PASS。
- 正式测试路线：Windows 10 原生 Playwright 用于本地快速测试；GitHub Actions Linux 作为权威 E2E 门禁。
- 当前不安装 WSL Linux 发行版；已启用的 WSL2 仅发现 `docker-desktop` 内部发行版，不作为项目测试环境。
- Stage 0 / Task S0-03 Git 仓库与恢复基线：产品经理人工验收 PASS（2026-09-04）。
- 本地 Git 仓库已建立于 `D:\eliogames`，默认分支为 `main`；提交身份仅配置于本仓库。
- 首个稳定恢复基线 commit：`2be7778eff5f4c2bbe1d9e4058c4d780a832a753`。
- 恢复验证：已从新仓库隔离克隆到临时目录；源与恢复副本 commit/tree 一致、必需文件完整、工作区干净。
- Stage 0 / Task S0-04 最小工程与版本锁定基线：产品经理人工验收 PASS（2026-09-04）。
- S0-04 稳定恢复点：commit `a2261ba9cd0f0773e9622aa75f50c8c4e0f3ba51`，tree `efd0f15b73cb22e71b8dbb1eeeaa5e868d95108d`。
- 工程基线：Node.js 24.16.0、npm 11.13.0、Phaser 3.90.0、Vite 8.2.2、TypeScript 7.0.2、Vitest 5.0.0、Playwright Test 1.62.1；直接依赖与锁文件已固定。
- S0-04 恢复验证：隔离克隆后 `npm ci`、类型检查、单元测试、production build 与 Playwright 浏览器测试全部通过。
- Stage 0 / Task S0-05 本地统一质量门禁与安全执行守卫：产品经理人工验收 PASS（2026-09-04）。
- S0-05 稳定恢复点：commit `1c2ec68f9981493b5d751c886587df23223a6428`，tree `eff799a0d4543ac123611e0385646fb6adeb3772`。
- 后续所有开发 Task 的统一本地质量门禁：在 `D:\eliogames` 执行 `npm run quality`；任一子门禁失败时整体必须失败并停止后续步骤。
- Stage 0 / Task S0-06 工程目录边界与架构决策基线：产品经理人工验收 PASS（2026-09-04）。
- S0-06 稳定恢复点：commit `691ba6d90a71c0dd7e7af304d8538f57b858eee6`。
- 后续开发必须遵守 `08_Architecture_Decision_S0-06.md` 的模块职责、依赖方向、状态唯一事实来源及状态/持久化/动画顺序；`npm run quality` 的第一道自动门禁为 architecture boundary check。
- Stage 0 / Task S0-07 远程仓库与 Linux 权威质量门禁：产品经理人工验收 PASS（2026-09-04）。
- S0-07 稳定恢复点：commit `ddf614bd81f508f3a7927d85c1474c13bf8c586c`，tree `2e7a03dda5aa4db19a7be4cb2b53d0475adac1df`。
- GitHub public repository：`https://github.com/qingchen171/MinePilot`；本地 `main` 跟踪 `origin/main`。
- 远程权威质量门禁：GitHub Actions `Quality` workflow 在标准 `ubuntu-latest` runner 上执行完整 `npm run quality`；本地开发门禁继续是在 `D:\eliogames` 执行 `npm run quality`。
- Stage 1 / Task S1-01 纯领域棋盘模型、坐标与 Cell State 基础不变量：产品经理人工验收 PASS（2026-09-04）。
- S1-01 稳定恢复点：commit `e5db9e3747fdb25271a066e86916c896d1d2f7a7`，tree `b2a12f667e2fba8f24cbde0e2b9809ca6f2038e7`。
- 后续实现约束：外部 JSON、存档与配置进入领域状态时必须经过运行时验证；状态转换必须通过集中纯规则完成，Scene/UI 不得直接修改领域对象；棋盘规则必须继续使用统一坐标/边界 API，不得散落重复索引计算。
- Stage 1 / Task S1-02 八邻域坐标与周围真实雷数纯规则：产品经理人工验收 PASS（2026-09-04）。
- S1-02 稳定恢复点：commit `7940bd2a334a3a4bb10b3cee3fe92943dbccd593`，tree `8d6ddfac25ce77bca6f6e1327a332fc9a9d24f30`。
- 后续邻域约束：所有八邻域规则必须优先复用 `getNeighborCoordinates`；Detection 的随机选择不得利用邻域数组顺序伪装随机；任何修改状态的命令必须独立验证目标合法性，不得把越界空查询当作成功操作。
- Stage 1 / Task S1-03 普通 Flag 的纯状态转换与目标合法性：产品经理人工验收 PASS（2026-09-04）。
- S1-03 稳定恢复点：commit `a503ef13a90977a3061d5f3bba892fd2b47e9d02`，tree `66c53e52a11f1ba2f4e688e5144d49b24924be46`。
- 后续 Flag 约束：Scene/UI 必须调用集中领域转换并消费结构化 Result，不得直接修改 Board；UI、音效与持久化等副作用只能根据真实 transition result 决定，`unchanged` 不得被当作状态变化；Flag 对移动合法性的影响留给后续移动规则；外部 JSON/存档恢复仍须经过运行时验证。
- S1-04 前置产品/技术边界（产品经理批准，2026-09-04）：Hidden Mine 是允许尝试进入但必须返回 `requires-resolution / mine-encounter` 的目标，不是普通 `not-movable`；S1-04 不揭示雷、不判定失败、不处理 Lucky/Revive，也不把角色位置永久提交到该雷。普通移动可选择任意合法坐标，不要求相邻、路径或寻路；Flag 无论真假均作为移动安全锁。
- S1-04 原子边界（产品经理批准，2026-09-04）：普通 Safe 移动在同一纯转换中原子更新最小 `RunState { board, characterPosition }`；未探索目标 Safe 同时转为 explored，已探索目标只更新位置，不允许出现角色已位于 Safe 而该 Cell 仍未 explored 的中间状态。角色开局位置为明确的 `outside-board / waiting`，不得用非法 Coordinate 伪装；首次 Hidden Mine encounter 不提交位置。
- Stage 1 / Task S1-04 角色位置与普通移动目标合法性纯规则：产品经理人工验收 PASS（2026-09-04）。
- S1-04 稳定恢复点：commit `f813f0058e0ca644a81679638718d64166e25e09`，tree `c1b13c007bcaa5ff450fcff67de7609cf647b499`。
- 后续移动约束：未来 Revive 的临时 Revealed Mine 站立必须使用明确特殊领域状态，不得放宽普通 `on-board -> explored Safe` 不变量；Hidden Mine 的最终 encounter/resolution 必须由后续集中规则完成；Scene/UI 只能消费 `moveCharacter` 结构化结果，不得自行移动权威位置；外部 JSON/Save 恢复 RunState 必须运行时验证。
- S1-05 产品/技术边界（产品经理批准，2026-09-04）：Hidden Mine 最终优先级固定为 Lucky 自动结算 > Revive 玩家选择 > Failure；S1-05 只建立权威 pending encounter、first-step 最小事实与无救济介入时的基础 failure 边界，不实现 Lucky/Revive 库存、消耗、选择、揭雷、道具、存档或 UI。
- S1-05 编排约束：pending encounter 期间普通移动必须拒绝；现有 `setFlagged(board, ...)` 不为本 Task 大改，未来 orchestration 必须阻止 Flag 或其他命令绕过/丢失 pending encounter。
- Stage 1 / Task S1-05 Hidden Mine Encounter 的待结算状态与基础失败边界：产品经理人工验收 PASS（2026-09-04）。
- S1-05 稳定恢复点：commit `d6edd50f80433d4d085a2e2fdd13c9d2f87fb1bd`，tree `c1389410906667cfcccf7c38b88c76164544b677`。
- 后续 encounter 约束：Lucky/Revive 必须消费同一 `pending-mine-encounter`，不得另建踩雷判断；Lucky first-step 必须使用 `hasTakenStep` 与 encounter 快照，不得从 characterPosition 重新猜测；Revive 临时站雷必须使用明确特殊位置状态；pending/failed 下未来 Run-level orchestration 必须阻止 Flag/Item 绕过生命周期，但当前不得为 Board-level `setFlagged` 引入 Command Bus 或大规模重构；外部 Save/JSON 恢复生命周期状态必须运行时验证。
- S1-06 编排边界：`won` 必须作为权威 Run phase，普通 `moveCharacter` 必须拒绝 won 后移动；现有 Board-level `setFlagged` 不在本 Task 重构，未来 Run-level orchestration 必须阻止 won 后通过 Flag、Item 或其他命令改变本局权威玩法状态。
- Stage 1 / Task S1-06 全部安全格实际探索的胜利判定与 Run 胜利边界：产品经理人工验收 PASS（2026-09-04）。
- S1-06 稳定恢复点：commit `c4bda35dc5a1efc668cf8b26a3f0c9c36f8e86c1`，tree `a9f8c53c76df0964431baf523aeae290e154b6bf`。
- 后续胜利约束：Airplane 等任何把 Safe 变成 explored 的机制必须复用统一 victory rule；外部 Save/JSON 恢复 won Run 必须运行时验证；won/pending/failed 下未来 Run-level orchestration 必须阻止 Flag/Item 等命令改变本局玩法状态，但当前不得为 Board-level `setFlagged` 引入 Command Bus 或大规模重构；关卡是否允许零 required Safe 属于 Level Config / Board Validator，不属于 Victory 规则。
- Stage 1 / Task S1-07 当前角色脚下数字查询纯规则：产品经理人工验收 PASS（2026-09-04）。
- S1-07 稳定恢复点：commit `6b10844a035b80ebbc6aaad7957223aebac598c5`，tree `c58935909167bb1da9a84f0637ba7e76efb046d3`。
- 后续数字查询约束：未来 Revive 的特殊 Revealed Mine 站立位置必须使 `getCurrentCellMineCount` 返回 unavailable，且不得放宽普通 `on-board -> explored Safe` 不变量；Scene/UI 只能消费统一 query，不得自行扫描 Board；数字显示/隐藏属于 presentation，不得写回 Board State；外部 Save/JSON 恢复仍须运行时验证。
- Stage 1 / Task S1-08 基础 Board Validator 与外部棋盘输入运行时验证边界：产品经理人工验收 PASS（2026-09-04）。
- S1-08 稳定恢复点：commit `a0d43c2347524cca161b5d6aa06bc782015ee296`，tree `6a724885127737544fa5d9580992656bd9a6ff9c`。
- 后续验证约束：Stage 2 Save parser 必须显式映射外部存储结构并复用当前 Board runtime validator，禁止以 `as BoardState` 绕过验证；未来 Level/Generator 产品策略验证必须与当前结构验证分离，不得把比例、可解性、教程规则或体验评分塞入当前 Validator；诊断保持机器可判断且不包含最终 UX 文案；RunState、phase、characterPosition 与 pending encounter 的恢复验证留给 Stage 2。
- Stage 1 / Task S1-09 可重放随机源与基础 Mine Placement 纯规则：产品经理人工验收 PASS（2026-09-04）。
- S1-09 稳定恢复点：commit `ecc217a1ab6248ab2a6b51dc299b3961cbfdd3b7`，tree `4eb65680f71746a7af36fb4e54c97e558dcc55e0`。
- 随机重放兼容合同：PRNG algorithm、seed、`nextInt` 映射算法、RNG 调用顺序、candidate 内容与顺序、placement algorithm、mineCount 共同决定结果；Mulberry32、rejection sampling、row-major/candidate ordering 与 partial Fisher-Yates 均不得作为普通内部实现静默修改。
- Golden compatibility 哨兵：seed `123456789`、row-major `3×3` candidates、mineCount `4` 的 expected coordinates 固定为 `(2,2), (0,0), (0,2), (1,2)`；未来测试失败时不得直接更新 expected，必须先判断是否破坏重放兼容合同。
- Stage 2 Save 约束：设计 Save schema 时重新评估保存最终 Board、保存 seed、引入 RNG/Generation version 及算法升级后的旧存档兼容方式；当前不提前实现这些 Save/versioning 决策。
- Stage 1 / Task S1-10 基础初始 Board 构造纯规则：产品经理人工验收 PASS（2026-09-04）。
- S1-10 稳定恢复点：commit `02b7bdef83de84c4eb2be9688d6aacd398539dd4`，tree `a307c69ff8c47c335145bb8819567d5218f02c9e`。
- Board 生成路径边界：`strategy -> candidates -> S1-09 placement -> S1-10 assembly -> BoardState`；S1-10 只组装上游已明确的 dimensions、Obstacle coordinates 与 Mine coordinates，不承担生成策略。
- 外部 Board 恢复路径边界：`unknown external Board data -> S1-08 validator -> BoardState`；生成路径与外部输入路径最终都必须汇聚到现有 `createCellState` / `createBoard` 权威模型，不得新增第二套 GeneratedBoard/MineCell/ObstacleCell 权威模型。
- Stage 1 / Task S1-11 核心闭环审计与剩余任务冻结：产品经理人工验收 PASS（2026-09-04）；Recovery Test PASS，可仅依赖正式资料恢复 Stage、已完成 Tasks、稳定 baseline、Stage boundary 与 Next Action。
- S1-11 审计 baseline：commit `7da1bf369e62d12c99cb714372c9724fd5676f4e`；source code changes `0`，tests changes `0`；审计期间本地 `npm run quality` PASS，Vitest 14 files、237/237 PASS。
- Stage 1 / Task S1-12 Run-level Flag 命令与生命周期门禁：产品经理人工验收 PASS（2026-09-04）。
- S1-12 稳定恢复点：commit `dac0058c00d7fc225bd8a04f4274b09cea2cc0d7`，tree `6d7a7601817e7f0d44dc31b743bdac268fa4979f`。
- S1-12 gameplay 边界：`setRunFlagged` 是实际 gameplay 的 Run-level Flag 入口；仅 active Run 委托现有 Board-level `setFlagged`，pending/failed/won 在调用 primitive 前结构化拒绝。只有真实 changed 产生保留角色位置、`hasTakenStep` 与 active phase 的新 RunState；rejected/unchanged 不产生伪造状态。
- S1-12 架构约束：Board-level `setFlagged` 继续作为合法 core primitive；未来 gameplay/systems/Scene/UI 不得绕过 Run-level command 直接修改 `run.board`；不得为此引入 Command Bus、GameManager、DI、event bus、generic reducer 或通用 orchestration framework。
- Stage 1 / Task S1-13 Core 生命周期集成与 Freeze Gate：产品经理人工验收 PASS（2026-09-04），结论 `A — READY TO FREEZE`。
- S1-13 最终 implementation baseline：commit `30c8087190fba0327201c2eeb8af45613f9dc6d7`；`src/core` changes `0`，未新增玩法规则或通用 orchestration framework。
- Stage 1 Freeze evidence：正式 `tests/integration/` 层与独立 `npm run test:integration` 已建立；Failure lifecycle、Victory lifecycle、deterministic generation composition 与跨模块不变量完整通过。Unit 253/253、Integration 4/4、Total 257/257、architecture、TypeScript、production build、Playwright 全部 PASS；GitHub Actions Linux `Quality` run `33819177341` Success。
- Stage 1 frozen repository baseline：承载本段 Freeze 状态的 documentation/status-only closeout commit；精确 hash 由 Git history 中 subject `docs(status): freeze Stage 1` 唯一恢复，并在 closeout 报告中记录。implementation baseline `30c8087190fba0327201c2eeb8af45613f9dc6d7` 永久保留。
- Stage 1 最终范围：Board/Cell 权威模型、Coordinate/dimensions、Obstacle 基础语义、八邻域、周围真实雷数、Board-level Flag primitive、Run-level Flag lifecycle gate、waiting/on-board 角色位置、任意合法 Cell 普通移动、Safe 原子探索、Hidden Mine pending encounter、first-step 事实、基础 Failure、Victory/won lifecycle、当前脚下雷数查询、外部 Board runtime validator、确定性可重放 RNG、基础 Mine Placement、初始 Board assembly、正式 Stage 1 lifecycle integration tests。
- Stage 1 冻结架构合同：`BoardState` / `CellState` 是唯一权威棋盘真值；统一构造链为 `createCellState -> createBoard -> BoardState`；生成路径为 `strategy/config -> candidates -> placement -> initial board assembly -> BoardState`；外部输入路径为 `unknown external board data -> runtime validator -> BoardState`；禁止第二套 Board/Cell/Mine 权威模型。
- Stage 1 冻结命令/生命周期合同：`setFlagged` 保留为 Board-level primitive，实际 gameplay Flag 必须通过 Run-level command；普通 `on-board` 必须指向 explored Safe；Hidden Mine 必须先进入 pending encounter，不得隐式 failure/reveal；Victory 只依赖 required Safe exploration；当前脚下数字是统一事实 query，不缓存。
- Stage 1 冻结随机合同：RandomSource、PRNG algorithm、seed、`nextInt` 映射、RNG 调用顺序、candidate 内容与顺序、placement algorithm、mineCount 均为 persistence-sensitive compatibility contract，不得静默破坏 golden test。
- Deferred-by-design 边界：Stage 2 为 State + Save、restore、restart/retry persistence concerns 与 migration/versioning；Stage 3 为 Lucky/Revive/Detection/Airplane；Stage 4 为 Rewards/Inventory/Shop/Tutorial/Benben/Level progression；Stage 5 为 presentation/UI/animation/audio；Stage 6 为 skins/mobile/bilingual；Stage 7 为 production levels/RC/deployment。这些均不是 Stage 1 缺失，不得因 Freeze 提前实现。
- Freeze 后风险约束：Stage 2 Save parser 必须显式 runtime mapping 并复用 Board validator，禁止 `as BoardState`；Stage 2 persistence design 必须正式处理 RNG compatibility/versioning；未来 Revive 必须用独立特殊 character-position state 表达临时站 Revealed Mine，不得破坏普通 `on-board -> explored Safe`；未来 Items 必须复用同一 pending mine encounter，不得另建 mine-hit logic。
- 已知观察/风险：Phaser bundle >500 KB 继续只是 observation；multi-tab duplication、奖励/援助复制与 reward farming 风险继续留待 State/Save、经济与 Future Requirements 对应阶段处理，不是 Stage 1 blocker。
- Stage 2 / Task S2-01 Persistence Boundary & Save Contract Design（只读设计）：产品经理人工验收 PASS（2026-09-04）。设计/审计基线为 Stage 1 frozen repository baseline `156edeecc478be2013ac0f1e691293a747bbce82`；本 Task source/tests/config changes `0`。
- Stage 2 persistence 核心合同：Runtime authoritative state 与 serialized Save DTO 严格分离；Save v1 必须有显式 `saveVersion`；当前 Board 以完整 authoritative facts snapshot 恢复；任何 load 必须经过 parse、validate、explicit map 与现有 constructors/validators 重建后才可成为权威 runtime state，禁止 `JSON.parse(...) as RunState` 或 `as BoardState`。
- Stage 2 persistence 提交/恢复合同：Refresh/reopen 恢复同一 Run 且不得 reroll；Restart/Retry 是未来新 attempt，不得与 restore 混用；required persistence 必须 commit 成功后才能 publish runtime/visual success；浏览器 MVP 采用 crash-safe 双 slot + head commit 边界，localStorage 仅为 adapter，不被视为事务架构。
- Stage 2 corruption/extension 合同：坏存档不得静默删除或自动覆盖；Seed、RNG version、generation version 只作为 provenance/compatibility metadata，不作为普通 F5 restore 的唯一依据；Stage 3/4 尚不存在的 runtime facts 不得提前伪造进 Save schema，未来 Account/Reward/Item facts 必须进入同一 versioned persistence aggregate。
- Stage 2 multi-tab 合同：采用最小 single-writer、revision、session gate；不宣称 localStorage 提供强事务或分布式锁。S2-06 的 session identity 必须与 Stage 1 gameplay deterministic RandomSource 完全隔离，不得复用或污染其 seed、调用序列或兼容合同。
- Stage 2 已批准 Task sequence：S2-02 Save v1 DTO 与纯映射/验证；S2-03 Version dispatcher 与 migration boundary；S2-04 Storage abstraction 与双 slot crash-safe adapter；S2-05 Persistence commit coordinator；S2-06 Single-active-session 与 revision conflict gate；S2-07 Refresh/reopen exact-restore integration；S2-08 Restart/Retry persistence semantics；S2-09 Stage 2 persistence integration 与 Freeze Gate。除唯一 Next Action 外不得提前执行后续 Task。
- S2-03 范围约束：当前只有 v1，只建立最小 version dispatch/migration boundary；不得建立过度抽象 migration framework，也不得虚构多代 migration。
- Stage 2 / Task S2-02 Save v1 DTO 与纯映射/验证：产品经理人工验收 PASS（2026-09-06）。implementation stable point `8e99c41c34ad839d21ab62886c325802846667d3`；GitHub Actions Linux `Quality` run `33991133893` Success。
- Save v1 strict DTO 合同：`serializeSaveDocumentV1(input)` 与 `validateAndLoadSaveDocumentV1(input: unknown)` 保持 Runtime State 与 serialized DTO 分离；load 必须经过 `unknown -> strict DTO validation -> validateBoardInput -> createRunState -> authoritative runtime`，禁止 DTO 直接成为 `RunState` / `BoardState`。
- Save v1 snapshot/reconstruction 合同：保存完整 Board authoritative facts snapshot；Board/Cell legality 继续由 Stage 1 validator/constructors 控制；CharacterPosition、phase、encounter 均显式验证与映射，`occurredOnFirstStep` 保存原事实而不重新推断；derived gameplay facts 不进入 Save。
- Save v1 严格性与隔离合同：unknown fields 一律拒绝；generation provenance 仅为 metadata，不参与 ordinary restore；serialize/load 不与外部 DTO 共享可变引用；Stage 3/4 尚不存在的 runtime facts 不得提前加入 v1。
- S2-02 延后边界：revision orchestration、JSON syntax parsing、storage adapter、version dispatch/migration 与 session coordination 均留给后续已批准 Task；S2-02 不实现这些职责。
- Stage 2 / Task S2-03 Version dispatcher 与 migration boundary：产品经理人工验收 PASS（2026-09-06）。implementation stable point `fd87d54a38b1e8412ab053d61d1e80949d05c9f7`；GitHub Actions Linux `Quality` run `33991965438` Success。
- Save version dispatch 合同：`CURRENT_SAVE_VERSION = 1`；`loadSaveDocument(input: unknown)` 只做最小 document/version inspection 与版本分类，current v1 完整委托 S2-02 `validateAndLoadSaveDocumentV1`，不得复制 Save v1 validation。
- Version classification 合同：missing、invalid、unsupported old、unsupported future 与 current-v1-invalid-document 使用明确结构化结果；`0` 是 unsupported old，negative/fractional/unsafe integer/NaN/Infinity 及非 number 是 invalid；不得把缺失或非法版本猜成 v1。
- Error preservation 合同：current v1 被 S2-02 拒绝时必须保留 `SaveV1ValidationIssue[]`，使后续 pipeline 能区分 unsupported version 与 supported-but-corrupt/inconsistent document。
- Migration boundary 合同：当前没有真实 migration，接缝仅为显式版本分支；未来原则为 `validated old DTO -> pure DTO-to-DTO migration -> current DTO -> current full validation/reconstruction`，migration 不得直接生成或绕过 authoritative Runtime，也不得修改 Stage 1 invariants。
- S2-03 延后边界：JSON syntax parsing 位于 dispatcher 外；storage、revision orchestration、session/multi-tab 尚未实现。当前不得虚构 v0 migration 或建立 migration registry、graph、plugin/schema framework 或 generic migration engine。
- Stage 2 / Task S2-04 Storage abstraction 与双 slot crash-safe adapter：产品经理人工验收 PASS（2026-09-06）。implementation stable point `88cb86a34b4c1bd5684f1251ad9448b977f5fee7`；GitHub Actions Linux `Quality` run `33992963965` Success。
- Storage boundary 合同：storage 层只处理 opaque serialized payload，不理解 Board、Run 或 Save DTO；`StringKeyValueStorage` 是最小 string key/value capability；browser `localStorage` 只存在于 `systems/persistence` adapter。
- Crash-safe layout 合同：使用固定 A/B snapshot slots、`head` 与 `headBackup`；`head` 是正常恢复的 commit authority，`headBackup` 只能恢复已知 committed pointer，不建立无限历史或任意 slot manager。
- Commit protocol 合同：始终执行 inactive slot write -> read-back envelope/slot/revision/payload verify -> protect previous committed pointer -> write new head；successful new-head write 是 persistence commit point，之后的 backup update 仅为 best-effort redundancy maintenance。
- Recovery protocol 合同：valid head 必须优先于另一 slot；head 无效时才尝试 valid committed backup；head/backup 均无法证明 commit 时，即使裸 slot revision 更高也不得自动提升，必须返回 no-save、corruption 或 storage failure 的明确结果。
- Data safety 合同：corruption 不自动 reset/delete；failed new save 不覆盖当前 committed slot，也不改变 authority head，last known committed snapshot 必须仍可恢复；storage unavailable/get/set/remove exception 使用结构化结果。
- S2-04 延后边界：不负责 Save DTO validation、JSON payload parsing、Runtime publish、revision progression/transition、stale-writer/multi-tab conflict 或 gameplay。S2-04 只验证 revision 是非负 safe integer，不判断某 writer 是否有权提交下一 revision。
- Stage 2 / Task S2-05 Persistence commit coordinator：产品经理人工验收 PASS（2026-09-06）。implementation stable point `e6b82fb831db87a24870c7fd39584dbf4c192359`；GitHub Actions Linux `Quality` run `33993518314` Success。
- Candidate commit boundary 合同：`commitCandidateSaveV1(storage, candidate)` 是当前 candidate persistence boundary；调用方只能在 persistence commit 成功并收到 `committed` result 后 publish candidate，任何 persistence failure result 均不得携带 candidate；coordinator 不拥有或替换 global Runtime。
- 正向持久化链：`candidate -> Save v1 serialization -> JSON -> crash-safe snapshot commit -> committed result`；Stage 1 Runtime 不因 persistence convenience 被修改，coordinator 当前不接 Scene、UI 或 gameplay autosave。
- 反向恢复链：`committed snapshot -> JSON parse -> version dispatcher -> Save validation/reconstruction -> authoritative runtime`；JSON syntax failure 与 Save/version failure 必须分离，backup recovery provenance 必须保留，storage-valid backup 仍须通过 Save validation 才能成为成功恢复。
- Cross-layer consistency 合同：storage envelope revision 与 SaveDocument revision 必须一致；successful new-head write 后的 backup update failure 只作为 warning 保留，不撤销已完成 commit。
- Revision/session 未决边界：`structurally valid revision != authorized next revision`。S2-05 尚未处理 expected-current revision、next-revision progression、stale writer、writer ownership 或 multi-tab conflict；这些属于 S2-06。
- Stage 2 / Task S2-06 Single-active-session 与 revision conflict gate：产品经理人工验收 PASS（2026-09-06）。implementation stable point `e1b3d161f7cb8e7211fdd8d3a2e73fc98bcfa2bb`；GitHub Actions Linux `Quality` run `33997625427` Success。
- Session/lease boundary 合同：session identity 与 Stage 1 gameplay deterministic RandomSource 完全隔离；writer lease 是 persistence coordination metadata，不进入 SaveDocument、Board 或 Run；lease ownership 与 revision authority 是两个独立概念。
- Writer lease 合同：writer 必须持有当前未过期且同时匹配 `sessionId + leaseToken` 的 lease；active unexpired owner 不得被静默抢占，expired lease 可 takeover；旧 owner 在 takeover 后不得 renew 或 release 新 owner lease。
- Revision authority 合同：fresh persistence 只允许 `expectedRevision = null` 且 `candidate.revision = 0`；已有 revision N 只允许 `expectedRevision = N` 且 `candidate.revision = N + 1`；same、lower、skipped 或 stale expected revision 均必须拒绝。
- Guarded commit 合同：必须读取真实 committed persistence revision；在 revision 检查前后分别验证 ownership，第二次 verification 位于 S2-05 commit 之前；guard failure 不进入 persistence commit，只有成功结果携带 candidate，实际 commit 继续委托 S2-05 coordinator。
- Persistence safety 合同：valid recovered backup revision 可作为当前 authoritative persisted revision；corrupt、malformed、unsupported persistence 不得被当作 no-save 覆盖；lease/revision/commit failure 均不得产生 publish-capable result。
- Concurrency limitation：当前只保证 `MVP best-effort single writer + stale-write rejection`。localStorage 没有 atomic compare-and-swap；两次 ownership verification 只能缩小普通 race window，不提供数据库级事务隔离、绝对互斥或强分布式锁。
- S2-06 race evidence：第一次 guarded ownership read 观察到 original session；第二次 read 前注入 racer，第二次 verification 正确拒绝；临时移除 second verification 时测试 FAIL，恢复 production 后 PASS，临时 mutation 未进入 implementation commit。
- Stage 2 / Task S2-07 Refresh / reopen exact-restore integration：产品经理人工验收 PASS（2026-09-06）。implementation stable point `53cfc41fb7f6b38c94b31a7843c588d135456f4d`；production code changes `0`；GitHub Actions Linux `Quality` run `33998506569` Success。
- Exact-restore 合同：refresh/reopen 必须从 persisted full authoritative Board 恢复同一 attempt，保留 `runId`、`levelId`、revision、Board dimensions、Mine/Revealed Mine/Obstacle、Safe exploration、正确及错误 Flag、character position、`hasTakenStep`、Run phase、pending target、`occurredOnFirstStep` 与 generation provenance；first-step 与 encounter 事实不得重新推断。
- Restore pipeline 合同：ordinary restore 不调用 gameplay RNG、Mine Placement 或 Initial Board assembly，不写 gameplay snapshot，不递增 revision，也不创建新 runId/new attempt；generation provenance 仅保留为 metadata，不参与 Board 再生成。重建结果必须是新的 immutable authoritative objects，不依赖旧 Runtime reference。
- Reopen session 合同：browser session identity 与 persisted attempt identity 分离，`sessionId` / `leaseToken` 不进入 SaveDocument；新 session 在旧 lease 活跃时可读取但不得取得 writer authority 或提交，lease expiry 后可接管并从 restored revision 执行 `N -> N+1`。
- Recovery/error 合同：backup recovery 必须保留 `recovered-from-backup` provenance；malformed JSON、invalid v1、unsupported future version、unprovable corruption 与真实 `no-save` 必须保持区分；corruption 不得自动 reset、生成新游戏或覆盖旧数据。localStorage 非原子 CAS limitation 与 S2-06 best-effort single-writer/stale-write rejection 边界不变。
- Stage 2 / Task S2-08 Restart / Retry persistence semantics：产品经理人工验收 PASS（2026-09-06）。implementation stable point `356fc477af8fed7b608c21e9c29a1dafb0aab095`；GitHub Actions Linux `Quality` run `34000030504` Success。
- Restart/Retry lifecycle 合同：refresh/reopen 保持 same attempt；explicit Restart 与 post-failure Retry 创建 new attempt。`restartCurrentAttempt` 仅允许 active/pending，`retryFailedAttempt` 仅允许 failed；Retry 对 active、pending、won 结构化拒绝，不发明 won-to-Retry 行为。
- New-attempt 合同：成功后保持同 `levelId`、dimensions、mineCount 与 obstacles，必须产生新 `runId`、revision `N -> N+1` 及与直接上一 attempt 不同的实际 Mine coordinate set；角色回到 waiting、`hasTakenStep = false`、phase active，且不继承 explored、Flag、Revealed Mine 或 pending encounter。
- Generation policy 合同：seed progression 位于 systems/policy 层，从 previous provenance seed 的下一 uint32 seed 开始；每个 candidate 复用冻结的 Mulberry32、rejection sampling 与 partial Fisher-Yates，并比较实际 Mine set。碰撞继续搜索，默认上限 4096；数学唯一布局返回 `no-alternative-mine-layout`，搜索耗尽返回 `generation-search-exhausted`，均不得 commit/publish；成功 provenance 保存实际采用 seed。
- Generation limitation：4096 次 search budget 不保证对所有理论上存在 alternate layout 的 configuration 都找到 alternate；当前安全保证是 exhausted 时明确失败，而不是接受相同雷图。禁止无界循环、仅凭 seed 不同宣称雷图不同，或通过改变 difficulty/mineCount/obstacles 制造差异。
- Identity/atomicity 合同：runId source 与 gameplay RNG 分离，same/invalid runId 必须拒绝；new attempt identity 与 generation identity 分离。流程固定为 old authority -> candidate generation/validation -> guarded persistence commit -> success 后方可 publish；任一步失败均保持旧内存及旧 persisted authority，失败结果不携带 publish-capable candidate。
- Revision/integration 合同：Restart/Retry 不重置 revision；stale expected revision、lost ownership 与 storage failure 继续由 S2-06/S2-05 边界拒绝，不得留下半个 attempt；成功后通过 S2-07 reopen path 只能恢复新的 runId、Board 与 revision，旧 attempt 不得重新成为 authority。
- Future new-attempt boundary：未来 attempt-local reward placement、Lucky/run-local facts、item usage 与 assistance 应接入同一 new-attempt boundary，但 S2-08 不创建假 Reward、Item、Account 或 Stage 3/4 Save 数据。

## 历史记录 — Stage 3 冻结候选

**STAGE 3 FROZEN CANDIDATE；STAGE 0/1/2 FROZEN / PASS**

Stage 0 工程骨架、Stage 1 核心棋盘、Stage 2 State + Save 均已 FROZEN / PASS，既有冻结标签保持不变。Stage 3 四大道具实现与生命周期集成已完成，产品经理批准执行正式 Freeze closeout。最终 implementation baseline 为 `d15add3ba83196c8b0ea6fabaeddf4e76b27eb1a`，不将本轮状态文档变更误记为 gameplay implementation。

### Stage 3 Freeze Closeout — FROZEN CANDIDATE

- 冻结确认规则：本状态提交在 PR/main Linux Quality 成功、独立 Reviewer PASS、Final Recovery Test PASS 后，以 annotated tag `stage-3-frozen` 指向最终 main closeout commit。标签存在且指向包含本段的已验证 closeout commit 时，Stage 3 正式状态为 **FROZEN / PASS**；标签创建前仅为 FROZEN CANDIDATE。通过 `git rev-parse stage-3-frozen^{commit}` 恢复 frozen repository baseline，避免在提交正文中伪造自引用 hash。不得移动或覆盖既有 frozen tag。
- 已完成范围：S3-01 Item boundary；S3-02 GameState/Account inventory/RunItemState/occupancy foundation；S3-03 Save v2 与只读 v1-to-v2 migration；S3-04 unified reveal/survival；S3-05 Detection；S3-06 Revive；S3-07 Airplane；S3-08 Benben boundary review（仅边界，不是实现）；Lucky automatic rescue；Stage 3 Item Lifecycle Integration。不得重新执行上述实现。
- 实现证据：Detection main `b367fa0`（PR #9）；Revive main `3e121ca116af959cba3be1851897dc4baccb24e3`（PR #11）；Airplane main `e104dd02b8dbfdfe174e7477a82d1d00386a00a3`（PR #12）；Lucky main `2d6c63d13664639edd9f3173bffbb2fdc3275364`（PR #14）；集成 main `d15add3ba83196c8b0ea6fabaeddf4e76b27eb1a`（PR #15）。本次统一收尾补齐 Revive、Lucky 与集成的完成记录，不改历史实现。
- 测试证据：最终 implementation baseline 本地完整 quality 为 Unit 522/522、Integration 81/81、Total 603/603 PASS，Architecture/TypeScript/Build/Playwright PASS；main Linux Quality run `34179859313` Success。新增 Stage 3 lifecycle 文件包含 7 个集成用例，使用真实 commands/coordinator/Save v2/guarded persistence，不 mock 权威转换。
- Reviewer evidence：Lucky branch `623c4b6ce3d76fcba254b1c4acf569234bec4668`、集成 branch `65687412d8b78a2ffa445007158a281e19695a45` 均经独立只读 Reviewer PASS 后进入 PR；集成审查核验真实测试断言与底层调用，未声称 Reviewer 重跑了 Builder 全部门禁。本次 closeout Reviewer/CI 必须另行实际执行，不能复用此记录冒充。
- 跨 Item evidence：首步 Lucky -> reopen -> 后续 pending -> Revive；Detection -> reopen -> Airplane -> won -> reopen；四道具消耗后 Restart/Retry 保留账户消耗且重置 attempt-local facts；旧请求不能覆盖新 attempt；Lucky/Revive storage、revision、ownership 失败保持旧 authority。每次成功提交后从完整 Save 重建，load 无写盘。
- Reverse Scan：已实现范围无第二套 Board/Cell/Mine/encounter truth、Item-specific 长期 State、Manager/Bus/framework、独立 Save 或 commit path、UI/Phaser gameplay 泄漏。本次 closeout 限状态文档，production/test/config 修改为 0。

### Stage 3 Frozen Item Contracts

- 共同 ownership：Board/Cell 只拥有真实格子事实；Run 拥有 phase/position/pending/first-step；Account inventory 跨 attempt；RunItemState 仅拥有 Detection/Revive/Airplane successful uses 与 Detection seed。GameState 是统一聚合，不建立 LuckyState、ReviveState、DetectionState、AirplaneState 或第二套 authority。
- Lucky：仅 pending + occurredOnFirstStep + lucky > 0 自动触发；复用 resolvePendingMineEncounterAsSurvived，Lucky -1，Revive 不消耗，不探索 Safe/不判胜/不调用 RNG。成功为 active + revealed-mine-occupancy；实际 gameplay 移动使用 moveCharacterWithAutomaticLucky。not-applicable 不等于无条件允许 Failure；technical error 不回退 Revive/Failure。load 不自动触发 Lucky，已恢复 pending 的 gameplay continuation 使用明确入口。
- Revive：仅 pending；首步且 Lucky 可用时拒绝 lucky-priority；inventory > 0、successfulReviveUses < 1。复用同一 survival primitive，Revive -1、uses +1；不改变 Safe exploration、不判胜。failed 不可 Revive，仍使用 Retry。
- Detection：active on-board/occupancy，非 waiting；周围八格排除中心；优先未插旗 Hidden Mine，否则 flagged Hidden Mine，复用 revealMine。无候选不消耗；每 attempt 最多成功 2 次。seed null 仅在有效候选中初始化，失败不提交 seed；当前选择使用该 seed，下一次 seed 为 uint32 +1，不是 generation RNG continuation，不能静默更改兼容合同。
- Airplane：active 三种位置均可用，pending/failed/won 拒绝；合法中心 + clipped 八邻域，不平移；Hidden Mine reveal 并移旗，Safe explored 并清除错误旗，Obstacle/已揭示雷保持。角色与 hasTakenStep 不变；统一 Victory settlement 可导致 waiting -> won。每 attempt 最多成功 1 次，无收益合法区域仍消耗。
- Occupancy：Lucky/Revive 共用 revealed-mine-occupancy，必须指向真实 Revealed Mine；普通 on-board 仍只能指向 explored Safe。当前数字 unavailable；可离开，不可普通重新进入；Refresh 恢复，Restart/Retry 清除。

### Stage 3 Frozen Save / Persistence / Recovery Contracts

- 唯一写链：GameState candidate -> explicit Save v2 mapper -> DTO/JSON -> existing guarded persistence/coordinator -> A/B committed head -> publish。资源与 Board/Run 在 candidate 内一起变化，禁止 commit 后补扣、UI 提前发布或 Item 直接写 storage。
- 唯一读链：committed snapshot -> JSON parse -> version dispatch -> strict validation/map -> Board/Run/GameState reconstruction。Runtime != DTO；full Board snapshot；unknown fields 拒绝；generation provenance 不用于普通 restore 重生成。
- v1 -> v2 为单一纯 DTO migration：验证 v1 -> DTO migration -> 验证/重建 v2；load 不写 slot/head、不递增 revision。未知 Detection provenance 为 null，不伪造 seed=0。首次真实 mutation 才提交 v2，无 migration framework，也没有待补的假旧 schema。
- Refresh/reopen = same attempt：runId/levelId/revision/Board/position/phase/inventory/usage/seed 原样恢复；不复制库存、不重置 usage。Restart/Retry = new attempt：库存保留真实消耗，本局 usage/position/progress 重置；same level/new runId/实际不同雷图/N+1；禁止用旧状态配新 revision 冒充当前权威。
- Stage 2 authority 不变：fresh revision 0，existing N only N+1；lease/revision gate、second ownership verification、new head commit point、backup committed pointer、非破坏性 corruption handling 继续有效；裸 slot 高 revision 不代表 authority。失败无 publishable candidate，不自动 Failure/reset。
- Known limitations：localStorage 无 atomic CAS/绝对 mutex；4096 generation search budget 可安全耗尽；Detection null seed 失败时只丢弃内部候选，不保证外部 entropy source 未被调用；Phaser >500 KB 为 observation；Reward farming 留风险 registry。本 Stage 不宣称真实 UI 游戏闭环已完成。
- 未来 State 扩展必须进入同一 versioned aggregate，显式说明 schema/version/migration compatibility，并回归 Stage 1/2/3；不得新建 persistence authority 或静默改 RNG/Save/Item 合同。
- Recovery checklist：仅从本文件、Specification、Development Protocol 与 Git history，必须恢复 Stage 0/1/2 frozen tags、Stage 3 完成范围/Item 合同、implementation 与 frozen baseline、限制及 Stage 4 planning 入口。若任一关键事实缺失，停止冻结并报告 GAP，不借聊天补设计。

### Engineering Reliability / ER-01

- ER-01 — Minimal AI Development Reliability Upgrade：独立工程可靠性 Task；不改变 Stage 0/1/2 frozen 状态，不开始 Stage 3 gameplay。
- 永久 AI 入口：repository-root `AGENTS.md` 只定位正式 authority 与不可绕过流程，不复制 Specification 或状态正文。
- Git integration：stable `main` -> `task/<task-id>-<short-description>` -> Builder implementation/tests -> local quality -> branch Linux Quality -> independent read-only Reviewer -> PR -> protected main -> main Linux Quality -> stable baseline -> status closeout。Implementation 不得直接 push 到 `main`。
- Builder/Reviewer gate：Builder 不得自证为 independent review；Reviewer 只读检查实际 diff、tests、scope 与 frozen contracts，输出 PASS/BLOCKED/NEEDS DECISION，不直接 Patch。Elio 不承担 Git、CI、diff、merge 或技术 review。
- Frozen recovery tags：`stage-0-frozen` -> `8b31b011b188914837e20bd68ae0f5082b3ccecd`；`stage-1-frozen` -> `156edeecc478be2013ac0f1e691293a747bbce82`；`stage-2-frozen` -> `1e14a0fff02359658a6b0c8f9e67d5f5576f41cc`。
- `main` 必须由 GitHub protection/ruleset 要求 PR 与 Linux `Quality` 成功后才能正常合入；不要求 Elio code approval，不引入多人、signed commit、linear history 或 conversation-resolution 企业流程。

## 唯一下一行动

**Stage 5 / S5-09 Product Acceptance Remediation — Desktop Presentation Redesign Implementation（Gate B 后的剩余交付，docs/22 §8.4）**

本入口在状态同步的 Reviewer、branch/PR/main Linux Quality、受保护合并及最终 Recovery 全部通过后生效。剩余 Implementation 由后续任务执行。完成后仍须按 docs/22 §8.5 通过适用工程回归、缺陷处置及 Elio 最终 hands-on Stage 5 产品验收，再另行授权 Formal Closeout。

### Gate B — small playable production-L1 slice — 工程集成完成 / 产品 PASS

- **VERIFIED — Elio 决定（2026-12-06）：** “Gate B 正式通过。旗帜、道具图标等占位美术保留为后续必须完成的事项。按仓库权威和审计规则继续推进。” 批准范围为 Gate B 的小型可玩生产 L1（9×9、10 Mines、无障碍）。下方后续义务与最终产品验收仍待完成。
- **VERIFIED — Git 和 Linux Quality：** 三个 PR 已合入受保护 `main`，各 merge tree 与对应 reviewed head 完全相同。以下各 run 的 `Linux quality gate` 与完整质量步骤均为 Success。#96 的 main attempt 1 被取消，attempt 2 实际通过。

| PR / 交付 | 最终 reviewed head | 合并 main | Linux Quality（branch / PR / main） |
|---|---|---|---|
| [#95](https://github.com/qingchen171/MinePilot/pull/95) — 可玩 L1、共享棋盘几何、受控越界探险角色与最小 HUD | `fcbbee831c5d1c4d2d05d06db7472ae4ce546c14` | `b850b30025ffeaeec337b54e2f3d54d54ebec2b2` | [40837659379](https://github.com/qingchen171/MinePilot/actions/runs/40837659379) / [40839128822](https://github.com/qingchen171/MinePilot/actions/runs/40839128822) / [40840951598](https://github.com/qingchen171/MinePilot/actions/runs/40840951598) |
| [#96](https://github.com/qingchen171/MinePilot/pull/96) — 蓝金动态数字、修正普通窗口失焦/聚焦导致的重进误判 | `8a98801d8d6704f41e3e975c7935f7f2cbbeddaa` | `a47c8e5a377c9e3c750a46499437db39ec3612c8` | [41621437983](https://github.com/qingchen171/MinePilot/actions/runs/41621437983) / [41628631680](https://github.com/qingchen171/MinePilot/actions/runs/41628631680) / [41633470473 attempt 2](https://github.com/qingchen171/MinePilot/actions/runs/41633470473/attempts/2) |
| [#97](https://github.com/qingchen171/MinePilot/pull/97) — F5 释放本页持有的 lease、跨页保留 Reload 要求、修正鼠标高亮并移除移动拖尾/圆环 | `32ec01fcbd66e5d0ebedbb6e962214c35ed51020` | `c6328a97354413f8f92078896594e8750b2eccd3` | [41678933945](https://github.com/qingchen171/MinePilot/actions/runs/41678933945) / [41682944022](https://github.com/qingchen171/MinePilot/actions/runs/41682944022) / [41685179080](https://github.com/qingchen171/MinePilot/actions/runs/41685179080) |

- **VERIFIED — 恢复副本与可复核证据：** 三个保留的隔离 checkout 均与上表合并 SHA/tree 匹配且干净，保有 build 产物。每份副本的三张生产分层 PNG 与三张 Gate A 参考 PNG 的哈希和尺寸均与对应 manifest 一致，设计几何 36+36 检查通过。Linux 日志确认 #95/#96/#97 分别通过 974/273/116、974/273/121、975/278/125 项 unit/integration/Playwright 测试。真实生产 L1 试玩、由生成 L1 构造的严格 v4 兼容布局覆盖、以及设计几何复核各有独立用途。
- **REPORTED — 历史 Reviewer、本地质量与 Recovery 执行：** 三个 PR 正文均记录对上表精确 head 的独立只读 AI Reviewer PASS；#96/#97 另保留本地审查报告。记录属于独立技术审查，GitHub 未提交对应的正式 approval。历史本地质量及 locked install/build、浏览器恢复 smoke 均报告 PASS；#96 记录原样 F5 和无写入的导航，#97 记录反复 F5 精确恢复后立即提交新 Move/Flag。#96 正文的合并后门禁待定字样已被实际 CI 结果和保留的最终 Recovery 记录取代。本轮复核已有记录及产物，未重跑历史套件或浏览器 smoke。
- **兼容与恢复：** `src/assets/GATE_B_HANDOFF.md` 及生产资产 provenance 保留当时的验收快照和 §7.1 记录；当前产品决定以本状态为准。#97 将现有 owner-checked release 接入页面会话销毁，保存仍由单一 Runtime/session 与 guarded Save v4 writer 执行，玩法、RNG、生产 L1、Item/Reward/Benben 及 Save schema/version 均保持。中断退出或释放失败仍走租约到期/显式 Reload，localStorage 无 atomic CAS。Gate B 稳定实现点为 `c6328a97354413f8f92078896594e8750b2eccd3`（tree `8add520936446b14920b81eaf43a13bcdafd3f97`）。本状态同步的门禁由对应 PR/Git/CI 与实际 Recovery 记录核验；若需回退，使用以该实现点为基础的受审查 docs-only revert，保留存档、草稿及历史验收。

#### Gate B 后的必交付项（docs/22 §§5–8）

- 落地 Home 和 Levels 的已批准方向；只将真实生产关卡作为可玩内容。完成生产旗帜及其他公开棋盘标记美术，未知 Safe 与隐藏 Mine 继续同样呈现。完成四种正式 Item 图标及依公开权威呈现的可用、不可用、临时和已消耗状态。
- 完成按情境呈现的 Item、Reward、Benben、pending/终局及教程反馈。视觉与音效只消费已提交、可证实的操作结果；保留可访问状态、九个教程里程碑及显式确认。Shop、Settings、Feedback 首轮统一风格。**FR-021** 另保留三页、弹窗及辅助页与核心页面同等级的全质量精修义务，须单独授权和逐页验收。
- 交付完整中文优先的集中式可见/无障碍文案和 `zh-CN` 页面信息。Home 角落明确语言可用状态，英文未完成时显示即将支持。交付获许可、可舒适循环的 BGM 及卡通 SFX；按 §6 为 Airplane、Lucky、Revive、踩雷待定与胜利提供视听反馈，保留已提交的两个音频设置及播放安全边界。所有素材按 §5 记录分层、权限、署名及性能，任何支出须 Elio 事先批准。完整双语、移动适配、Skin、后续正式关卡及部署继续按 Stage 6/7 锁定边界待办。

### Gate A visual PASS / narrow controlled-overflow Design FROZEN — COMPLETE

- Elio 的明确产品决定：Home、Levels 与最后放大主角/数字的 Game 三屏方向 **Gate A PASS**。精确归档为 `docs/design-references/s5-09-gate-a/` 中 `home-1366x768.png`、`levels-1366x768.png`、`game-1366x768.png`，均为 1366×768；完整 SHA256 及原稿对应关系以 `reference-manifest.json` 为准。最终 Game 原稿为 `design-drafts/s5-09-gate-a-game-presence-r1/game-1366x768.png`，SHA256 `393FD00202FA62871E2DEEBE882A8F3A081240AC59774939832BE2E9E4CECCD6`，不得回退到旧选稿。这是设计参考批准，不是生产资产批准、可玩证据或最终 Stage 5 产品验收。
- Elio 直接确认拥有/已获输入参考素材授权，允许公开设计归档；未来生产素材许可、署名、分层与性能清单仍须满足 docs/22 §5。
- docs/22 §2–3 明确逻辑当前格与装饰绘制范围：允许头盔/上身/尾包/数字受控越界，双脚与接触影在当前顶面；不扩大 DOM hit，不读取隐藏事实。四个格宽及边角计算入口 `node docs/design-references/s5-09-gate-a/geometry.mjs`；这是设计几何复核，不是浏览器测试。
- **VERIFIED — Git/受保护合并：** PR [#93](https://github.com/qingchen171/MinePilot/pull/93) 已于 2026-10-29 合并；最终 reviewed head `0141d7725538312e6e4b88c0cb9c802bafecfa63`，实际 merge/main baseline `d5c369eae45523b904488b263cd277649868ca33`，两者 Git Tree 均为 `7fffbe19b1bcc20722440616127e893d283f9689`。本次从 GitHub API 与实际 Git objects 重新核验；main protection 要求 strict `Linux quality gate`。PR #93 仅十个 docs/设计参考文件，production/tests/config/Save/Runtime changes = 0。
- **VERIFIED — Linux Quality：** [branch 40457865982](https://github.com/qingchen171/MinePilot/actions/runs/40457865982) 和 [PR 40465130743](https://github.com/qingchen171/MinePilot/actions/runs/40465130743) 均在 `0141d7725538312e6e4b88c0cb9c802bafecfa63` Success；[main 40805144225](https://github.com/qingchen171/MinePilot/actions/runs/40805144225) 在 `d5c369eae45523b904488b263cd277649868ca33` Success。本次核验 workflow、job 与 complete quality step 均实际完成成功，不将历史 CI 当作本状态同步 PR 的 CI。
- **REPORTED — 原独立只读 AI Reviewer：** PR #93 body 记录最终 reviewed head `0141d7725538312e6e4b88c0cb9c802bafecfa63` 的 PASS；初审指出一处提前声称 frozen 的 README 句子，修正后复核 PASS。此为保留的独立 agent 审查报告，不是 GitHub human approval，也不冒称本轮重新执行 full-diff review。
- **REPORTED — 原本地质量与最终隔离 Recovery：** 原完整 `npm run quality` 在 `2ab5184f04273b93af3569e7402e6e6c37f6878d` PASS：64 unit files / 968 tests、32 integration files / 273 tests、66 Playwright tests，Architecture/TypeScript/Build PASS，未出现 EACCES；随后 `0141d77` 只修 README 句子，合并树不变。上一轮最终隔离副本在 `d5c369e` 恢复参考图、哈希、尺寸、36 exact-minimum + 36 allocated-viewport geometry cases、唯一 Next Action 与阶段限制并保持 clean，报告 PASS。该报告是本次接收的历史证据，不冒称重跑本地 suite/Recovery，也不把算术称为浏览器实现证明。
- 上述门禁支持本次窄幅 **Design FROZEN / COMPLETE**；只完成 Gate A 设计冻结，不关闭 S5-09。当前 status-only PR 自身的质量、独立 Reviewer、branch/PR/main CI 与最终 Recovery 证据由其实际 PR/Git/CI 记录恢复，未完成前不得预称 PASS。本状态差异回滚为受审查的 docs-only revert，恢复点 `d5c369eae45523b904488b263cd277649868ca33`；不撤销 Elio 历史 Gate A 批准、不删草稿、不改 Save 或移动 frozen tags。
- Gate A 冻结时留给 Gate B 的浏览器与资产证据，现由上方 #95–97 和 `src/assets/GATE_B_HANDOFF.md` 追踪。Gate A 三张 PNG 获准作为设计参考归档。生产用分层素材单独按 docs/22 §5 核查来源与权利；剩余正式美术仍待交付。

Historical entry superseded：下方原 Desktop Presentation Redesign Implementation 的条件入口与早期 Design Freeze 记录只保留历史，不覆盖本轮窄幅冻结及上方唯一下一行动。

原窄幅 Design Freeze 的条件入口已由上方 Gate A、Gate B 证据及唯一下一行动取代。最终 Stage 5 hands-on 产品重验仍按 docs/22 §8 单独执行。

### Historical — S5-09 Desktop Presentation Redesign Design Freeze 受控文档门禁

以下保留早期设计冻结候选时的门禁快照；其中“本次/当前/以后”的条件时态不覆盖上方 PR #93 完成事实、Gate A PASS 或唯一下一行动。

- Elio 已批准五项 Attack 发现修正后的设计进入 **Design Freeze**，不等于批准未创建的视觉资产或可玩切片。冻结候选主合同为 `docs/22_S5-09_Desktop_Presentation_Remediation_Design_Contract.md`；其四视口、格内动物/头顶数字、已提交结果驱动效果、分层素材与预算、中文/真实音频、Gate A/B、回归及回滚边界属于下一阶段 Implementation 的验收要求。
- 本次窄幅 §7.1 修订只澄清 Specification §1/§3.2/附录 A 当前格数字的位置、Stage 5/S5-05 首轮 Home 语言信息入口、S5-08 脱敏效果目标/提交终点/锚点，以及 S5-09 G7–G9 的**附加**桌面/音频/产品门禁；具体 reason、compatibility、schema/migration、regression 和 rollback 见 doc 22 §7。原 G1–G9 技术证据及 PR #90 不被撤销；Save v4、单 Runtime/session/guarded writer、L1 9×9/10 Mines、玩法/RNG/Item/Reward/Benben 不变。
- 此段只在本次受保护 docs-only PR、branch/PR/main Linux Quality、独立 Reviewer 和最终 Recovery 实际完成后构成 **Design FROZEN / READY FOR IMPLEMENTATION**。工作分支中的文本是待核验候选，不宣称当前 Reviewer、CI 或 Recovery 已通过；具体 revision/PR/run 由 GitHub/Git 事实恢复。
- **产品验收仍 FAILED**，S5-09 未 PASS/CLOSED，Stage 5 IN PROGRESS，Stage 6/7 LOCKED，不得创建或移动 Stage 5 frozen tag。Gate A 三屏视觉构图、Gate B 生产 L1 可玩切片、最终 Elio hands-on 产品重验为以后分别可拒绝的门禁；FR-021 后续二级页同等级精修不因基础统一而完成。任何支出须 Elio 事先逐笔批准，预算目标 ≤$100、绝对上限 $200，旧 `$0–$80` 不是报价。

### S5-09 技术证据保留 / 产品验收 FAILED / Roadmap v1.0 受控接收

- Elio 于 2026-10-18 明确拒绝现有 Stage 5 主观视觉与音频体验，同时接受既有技术实现证据。**产品验收 FAILED；S5-09 Formal Closeout BLOCKED，Stage 5 IN PROGRESS，Stage 6/7 LOCKED**。不因此虚构新的 production-code P0/P1 缺陷，也不撤销 S5-01–S5-08 历史工程 closeout。
- 保留实现 PR #90：base `c2c2c76a798f699cf710beb57911a270ef7863da`，head `445c045dc38112c9cb71d7739b842aa226a38780`，已合并 main `04baf1ce2a2938d0d38ced418f63d9dfba5d6bcd`。实际八文件 diff 仅 tests 与 G1–G9 evidence ledger，production/config/Save 修改为 0。GitHub branch/PR/main Quality runs `38983955824` / `38984602019` / `38985418497` 已核验 Success；原 independent full-diff PASS 为 Elio 本任务确认接受的既有报告，不冒称本轮重新执行或 GitHub review approval。
- `19_S5-09_Presentation_Integration_Freeze_Gate_Design_Contract.md` 与 `20_S5-09_Presentation_Integration_Evidence_Ledger.md` 原样保留；技术通过不能替代 G7/G9 的实际主观产品验收。production / controlled catalog / strict-v4 compatibility fixture 来源继续严格区分；测试 L2–L5 不等于已上线内容。
- 已批准原始路线书原样纳入 `MinePilot_Master_Roadmap_v1.0_Confirmed.md`；权力低于 Specification、Protocol 与本状态文档，不是冻结合同。原文“待入库”是签收前快照，当前生效门禁见本段；不可据此重复任务或越权实现。完整决策、证据分类、§7.1 影响登记与恢复清单见 `21_S5-09_Product_Acceptance_Rejection_Change_Intake.md`。
- 新产品方向包括桌面横屏 1366×768 非裁切基线、统一温暖多彩 Q 版探险、可用高质量 AI 占位、格内探险动物与头顶当前数字、棋盘优先、Home/Levels/Game 优先、Shop/Settings 基础统一后仍必须精修、正常局减少常驻帮助、明确奖励/道具/终局反馈、真正舒适 BGM/卡通 SFX、中文优先及首轮 Home 角落真实可用状态的语言入口。不得伪装完整英文切换；完整双语和专用手机竖屏仍为后续承诺。FR-021 永久跟踪二级页面精修，不重复或降级既有 Stage 6 承诺。
- 本条为**历史接收阶段记录**：当时 Frozen-boundary 影响仅登记、尚未修订；本次后续 Design Freeze 的批准窄幅修订见上方及 doc 22，不能误读为该 intake 当时已批准实施。Save v4、单 Runtime/session、guarded writer、已冻结 gameplay/RNG/Item/Reward/Benben 与 L1 9×9/10 Mines/无障碍不变；只看到少数公开雷不构成调难度授权。未生成资产、未购买素材、未创建/移动 Stage 5 frozen tag。
- 技术恢复点为 `04baf1ce2a2938d0d38ced418f63d9dfba5d6bcd`，不是产品验收通过版本。文档撤销使用 reviewed revert，不能清除验收拒绝事实而伪造 PASS；未来表现回退必须保留 Save v4 和已提交资产。后续须重新取得 Elio 实际产品验收及适用工程/文档门禁，才能恢复 Formal Closeout/Stage 5 Freeze。

### Stage 5 / S5-09 — Presentation Integration & Stage 5 Freeze Gate Design — 历史 FROZEN / READY FOR IMPLEMENTATION

Historical entry superseded：以下保留设计冻结时记录，原 PR #89 的 Implementation 入口已执行至 PR #90；当前产品验收拒绝与唯一下一行动以上方为准。不得把这里的历史未来时态当作重新执行 Implementation 或继续 Formal Closeout 的授权。

- 冻结合同：`docs/19_S5-09_Presentation_Integration_Freeze_Gate_Design_Contract.md`。G1–G9 分别约束桌面跨页/Attempt、四独立提交的 Reward→合法 leave→局外 Shop→新局/F5、Board/Item/terminal、Benben 3/10 双结果与独立 claim/card、Reward/tutorial、authority/recovery、效果/音频/无障碍、1280×720 与 1024×768 客观布局、工程及 Elio 验收治理。每门禁须区分现有证据、未来缺口、production/controlled-catalog/strict-v4-fixture 来源、已提交/持久化事实、失败条件与责任；不可把兼容 fixture 称为已上线生产内容。
- 合同-only reviewed head `ef97993ad7a7068b082e505b3919fab63d2b39eb` 经独立只读 Reviewer PASS；PR #88 仅新增该文档，合并 main `070e0c4b4d534e86e68816ee132b6d03f0660544`。本地 `npm run quality` 实际 PASS：968 Unit、267 Integration、55 Playwright，Architecture/TypeScript/build PASS；branch/PR/main Linux Quality runs `38976881879` / `38977713631` / `38978450908` 均对相应 revision 报 Success。合并后从正式 Git/合同/控制文档做合同 Recovery：可恢复 G1–G9、四项 Attack 修正、未完成的未来 Implementation 证据、单一 Save v4 authority 和 Stage 5 未冻结边界。
- 本设计任务 production/tests/config/Save changes = 0；未运行 S5-09 Integration、未取得 Elio Stage 5 hands-on 产品验收、未打 `stage-5-frozen` tag。S5-09 Implementation 必须再过 targeted/full quality、独立 full-diff Reviewer、branch/PR/main Linux Quality、Recovery 与缺陷处置；之后单独 Formal Closeout 才能在 Elio 实际批准且全部门禁满足时考虑 Stage 5 FROZEN。现有 localStorage best-effort lease、仅生产 L1/普通 Reward、一次性反馈 F5 可错过及浏览器音频差异仍为已知限制；不提前认证 Stage 6 或全 MVP 发布。

### Stage 5 / S5-08 — Animation, Audio & Copy Polish Implementation — PASS / CLOSED

- 接受的实现：PR #86，最终独立只读 full-diff Reviewer 对 `9770d031e69b2c309b4ddf0515c1c1551865cbaa..d41926664e920d70e1b842797e3a5200e74d4ebb` 判定 PASS；实现 branch head `d41926664e920d70e1b842797e3a5200e74d4ebb`，合并 main baseline `e84dbfdabc2816dd4bcda484871d9d6cbba82af8`。Reviewer 首轮 BLOCKED 指出监听器销毁和 §8 证据缺口；最终修订断开观察者/监听器、补真实受保护会话及浏览器证据，并修复最后 Safe 胜利提示被 Move 覆盖的表现问题。此 Reviewer 是任务中的独立只读技术复审，不冒称 GitHub 审批记录。
- 冻结合同 §8：同一已提交 immutable envelope/result 才产生脱敏一次性效果；精确保留 Retry identity，Reward/Lucky 使用既有 proof，不从 F5、重绘或库存差推断；权威画面和稳定可访问文本先更新，可取消效果与限流音频在后。unit/architecture、真实 guarded Save v4 session（含 Airplane、胜利、Shop、Settings）、浏览器中断/异步音频/Recovery 及 S5-02–S5-07 回归均已覆盖。实现阶段本地完整 `npm run quality` 实际 PASS：968 Unit、267 Integration、55 Playwright，Architecture、TypeScript、build 同时 PASS；本次未发生 Windows Playwright `EACCES`。branch/PR/main Linux Quality runs `38966292792` / `38967206379` / `38967840130` 均对相应精确 SHA 报告 Success；PR #86 实际合并且 diff 为 26 个 S5-08 presentation/guard/test/asset-provenance 文件。
- 素材：`docs/S5-08_Asset_Provenance.md` 记录 Phaser 几何图形和 Web Audio 合成音为项目自制占位，新增第三方/付费素材为 0、费用 0；不宣称最终美术/音乐主观验收，未来外部素材须核许可证/署名，支出先获 Elio 批准。
- 冻结与回滚：Stage 0–4 gameplay、单 production Runtime/session、Save v4 schema/version、唯一 guarded writer、生产关卡及 Stage 6 范围不变；本形式收尾仅修改本状态文档，不改 production/tests/config/Save。实现若需回退，只能受审查地撤销展示效果/音频/文案增量，保留已提交 Runtime 与 Save v4；本次文档回退为受审查的 docs-only revert，不重置存档或移动 frozen tags。非阻塞限制：F5 可错过一次性庆祝但不丢已提交资产；浏览器 autoplay/可见性行为不同；localStorage 无 atomic CAS；生产仅一个关卡且当前 generator 不生成 one-time Reward；Phaser bundle >500 KB warning。
- 形式收尾 PR #87 仅修改本状态文档，合并 main `18c53ccb5a553168cc51b5a73729ded688d14cc2`；branch/PR/main Linux Quality runs `38969567715` / `38970457217` / `38971130879` 均 Success。S5-08 的旧 S5-09 Design Review 入口已由上方当前唯一下一行动取代；不把本历史收尾证据当作 S5-09 Implementation 或 Stage 5 Freeze 证据。

### Stage 5 / S5-08 — Animation, Audio & Copy Polish Design — FROZEN / READY FOR IMPLEMENTATION

- 冻结合同：`docs/18_S5-08_Animation_Audio_Copy_Polish_Design_Contract.md`。四项 Attack 修正为：同一已提交 immutable envelope/result 的脱敏一次性效果证明（精确保留 Retry identity）；权威状态即时渲染与稳定无障碍文本优先、可丢弃且按 epoch 失效的装饰效果；页面生命周期唯一 audio adapter，Settings/visibility/Recovery/外部权威变化及异步 `play()` 过期均能立即停播旧 handle；完整句式与 ARIA 文本使用 typed centralized semantic copy。外部权威 dirty 信号不暗中清除无关 retained Retry；uncertain 不重放。素材来源与许可证须可追溯，任何支出须先获 Elio 批准。
- Protocol §7.1：受影响的冻结接口限于 S5-02 presentation adapter/envelope 与 bootstrap 脱敏交接、S5-07 同操作 Reward/Lucky 证明及精确 Retry 归属、S5-06 非交互效果层、S5-05 reload/freshness 信号、S5-04 public Settings 消费；兼容性、无 Save/schema/version/migration 影响、回归义务和受审查回滚详见合同 §7，unit/真实 guarded-session/browser 实现验收矩阵见 §8。单 Runtime、Stage 1–4 gameplay、Save v4 writer、Shop/navigation/board 输入和 Stage 6 边界不变。
- 已发生的 Design Freeze 证据：合同-only 提交 `4a8814dab786a1647cd059715a500ca8e4b2ab18` 经独立只读 Reviewer 对该精确 revision PASS；PR #84 仅新增合同文件，合并 main `71461f7fb881a9e96ccb3c6fbeb38266fae91ad7`。本地 `npm run quality` 全部 PASS（960 unit、259 integration、50 Playwright）；branch/PR/main Linux Quality runs `38956157204` / `38956957553` / `38957856362` 均 Success。合并后 Recovery 检查可从正式合同、现有状态、Git/CI 恢复四项 Attack 边界、§7.1、验收与单一后续入口；此次设计冻结未修改 production/tests/config/Save，也不等于 S5-08 Implementation 完成。

### Stage 5 / S5-07 — Item, Reward, Benben, Terminal & Tutorial Presentation Implementation — PASS / CLOSED

- 接受的实现：PR #82，最终 reviewed implementation head `a25b0ea00f4e4f9f75af731d401c05a72f240d4c`，合并 main baseline `e6b45fe8a2d5a30107a93d7fc3d4214dce270082`；diff 限于 9 个 presentation/config/bootstrap 文件和 11 个相关测试文件。独立只读 full-diff Reviewer PASS；此前对 Game 精确保留 Retry、stale/uncertain 棋盘禁用和受控 L2 浏览器证据的阻断均在最终 diff 中修复并复审通过。
- Contract §7 验收：脱敏 public allowlist、未知 Safe/Mine 等价及无秘密字段/别名；同一已提交操作与可信前态证明的一次性 Reward 回执，F5 不重发；原生控件去重、精确 retained-envelope 归属、Airplane 选中目标与既有 Move/Flag 语义；四 Item、Benben entitlement/临时卡、pending/failed/won、九个精确 tutorial ID 及显式确认；historical restriction、失败/并发/uncertain/Recovery 均由 unit、真实 guarded production-session integration 和 browser 回归覆盖。既有 Shop、navigation、S5-06 与 Save v4 回归继续通过。
- Reward 证据来源按 PR #81 与设计合同 §6–7 的 Protocol §7.1 澄清严格区分：普通 Reward、同次 Airplane 多 Reward 使用 catalog-generated 情景；L4 one-time Reward 使用严格验证、预载的合成 Save v4 兼容 fixture，再经真实 production session Move、guarded commit/reopen 验证单次 Account claim/资产与回执。后一证据**不**证明当前 generator 可生成 one-time Reward；未修改 Reward generator 或 Save validator。
- 质量与治理：最终实现 branch/PR/main Linux `Quality` runs `38098371784` / `38098706490` / `38099015647` 均 Success；本地 architecture/typecheck、960 Unit、259 Integration、build PASS，原样 Windows `npm run quality` 在 Playwright dev-server `127.0.0.1:5173` 因 `EACCES` 停止，不能称本地完整 PASS；先前 alternate-port Chromium 50/50 PASS，最终 L2 定向浏览器 3/3 PASS，权威 Linux 浏览器门禁均成功。Recovery 可从正式文档、PR #81/#82、测试和 Git 历史恢复实现与边界；本次 docs-only closeout 的 Reviewer、PR/main CI 与最终 Recovery 以实际 Git/CI 记录为准，不预写未来证据或自引用 SHA。
- 冻结边界保持：Stage 0–4 FROZEN、单 Runtime/session、Save v4 schema/version 与 guarded writer、production catalog、Stage 1–4 gameplay/economy/persistence 不变；本次 closeout 仅修改本状态文档，不改 production/tests/config。已知限制：生产仅 `level-001`、普通 Reward、无障碍；一次性短命回执可因立即 F5 错过，但已提交资产/claim 可恢复；localStorage 无 atomic CAS；Windows 默认 Playwright 端口 `EACCES` 与 Phaser >500 KB warning 未解决。回滚为对本次状态文档 closeout commit 的受审查 revert，不回退或破坏 Save。

### Stage 5 / S5-07 — Item, Reward, Benben, Terminal & Tutorial Presentation Design — FROZEN (historical design entry)

- Elio 已接受 S5-07 Design Review、Attack Review 与 corrected design；六项 Attack finding 的单一、可恢复设计及实现验收矩阵见 `docs/17_S5-07_Item_Reward_Benben_Terminal_Tutorial_Presentation_Design_Contract.md`。设计文档由 PR #79 合入 `0eb6d7a5fcd2925fc3b76242a5ed72296767db10`，独立只读 Reviewer PASS；branch/PR/main Linux Quality `38087640597` / `38087916561` / `38088193399` 均 Success，首轮 Recovery Test PASS。本段为实现前设计记录，实际实现状态见上方。
- 冻结边界：可信层逐字段脱敏公开 Item/Benben/terminal/tutorial 能力，不泄漏隐藏 Mine/Reward，不将历史 `legacy-excluded` 解释为整局不可写；Reward 回执只由同一操作的真实 committed result 与可信 before-state 证明、一次性交付；S5-07 原生控件每次激活只提交一次，精确 token 归属 retained Retry；Airplane 只读复用 S5-06 DOM 棋盘的明确选中目标；九个 S5-04 tutorial ID 均有可观察触发与显式持久化确认。所有 gameplay、Reward、Benben 与 terminal legality 仍由 Stage 1–4 production commands 最终决定。
- Protocol §7.1：原因是 S5-07 表现能力所需的最小公开事实、operation-bound feedback/retained ownership 与棋盘目标交接；受影响冻结边界仅 S5-02 projection/result/retained-operation 及 S5-06 selected-target presentation 接口。兼容性保持 S0-06、单 session、精确 reason/retry/uncertain、桌面 Move/Flag、S5-03 Shop 与 S5-05 replacement；Save v4 schema/version/migration、Stage 1–4 gameplay、production catalog 与 persistence writer 均不变。回归计划、无别名/隐私/浏览器/失败注入证据和 scoped Git revert 回滚见新合同 §6–7。
- 当前 production catalog 仅 `level-001`、普通 Reward、无障碍；L2–L5 与 obstacle 教学使用受控测试 catalog，one-time Reward/L4 仅以严格验证、预载 Save v4 证明兼容性（见上方 PR #81 澄清），不增加正式关卡或生产测试后门。一笔 commit 的短命 Reward 回执可在立即 F5 时错过，已领取事实/资产仍由 Save v4 恢复。localStorage 无 atomic CAS、Phaser bundle warning 与浏览器原生事件差异等既有限制保留。本设计无新的 Elio 产品决策。
- 本次仅新增 S5-07 设计合同并同步本状态文档；production/tests/config/Save implementation changes = 0。local Windows `npm run quality` 的架构、TypeScript、948 unit、247 integration 与 build PASS，Playwright dev server `127.0.0.1:5173` 报 `EACCES`，不能称本地完整 PASS；权威 Linux branch/PR/main Quality 全部 Success。实际 final baseline 由 Git HEAD/remote main 核实，不在文档虚构自引用 commit。Stage 5 保持 IN PROGRESS。

### Stage 5 / S5-06 — Board, Character & Input Presentation Implementation — PASS / CLOSED

- 实现 PR #76 已合并 main `be191aaf1fa19a8a39ddf7b6130feca9cf389678`；限定键盘 blocker 修复 PR #77 已合并 main `72d7419e2c9a73058e03bb3ab414f636ba70bc89`。PR #77 的先行回归测试 commit `08d87a782b2108a8cfd7d3cc24a28b08d2cddd4d` 在 Linux Quality `38078609744` 确认失败；修复 commit `cd078b901ac1b96389bcc1a126958b83c913749f` 消除焦点切换后遗留 keyDown、错目标 keyUp 与伴生 click 的重复/阻塞风险，新 Enter/Space 可立即激活。PR #77 diff 仅涉及 board activation/DOM presentation 与相应 unit/browser tests。
- Contract §7 的实现证据：`src/systems/presentation/public-facts.ts` 仅输出脱敏 row-major Board appearance、已提交位置与可信当前格数字；`src/main.ts` 在单一 production session/presentation root 下接线 DOM 唯一输入面与共享 `boardLayout`，Phaser `BoardScene` 仅绘制。桌面主键 Move、次键 Flag、显式 Flag 目标、键盘与触摸独立模式；同步提交后的同目标多击、键盘重复/合成 click 去重，另一目标可立即操作。pending/failed/won 无棋盘输入；occupancy、零格反馈、F5/Scene 重建、stale/uncertain/存储失败均只展示已提交公共事实；PR #74 的 Game-route reload 协调持续由浏览器回归覆盖。
- 直接测试与 Linux 门禁：最终 PR #77/main 的 Architecture、TypeScript、build、948 Unit、247 Integration、30 Playwright 全部 PASS；PR #76 branch/PR/main Quality `38006955963` / `38006959817` / `38007245022` Success；PR #77 branch/PR/main Quality `38078761312` / `38079107220` / `38079388004` Success。实现与限定修复均经独立只读 Reviewer PASS；最终验收还包含真实浏览器焦点丢失后重新 Enter/Space、两标签路由恢复和守卫式 Save v4 reopen。Windows 原样 `npm run quality` 的 Architecture、TypeScript、Unit、Integration、build PASS，Playwright 启动 `127.0.0.1:5173` 报 `EACCES`，不可称本地 full PASS；权威 Linux Quality 为 Success。
- 保持 Stage 1–4 frozen gameplay、单一 Runtime/adapter、Save v4 schema/version/reader/guarded writer、production catalog 与 S5-02/S5-05 操作结果和导航合同不变。本 Formal Closeout 仅更新本状态文档，不修改 production/tests/config/Save。已知限制仍是 localStorage 无 atomic CAS、仅一个 production Level、浏览器原生事件差异、Windows Playwright 端口环境与 Phaser >500 KB bundle warning；不宣称这些已解决。本次 docs-only closeout 的 Reviewer、PR/main CI 与最终 Recovery 以实际 Git/CI 记录为准，不预写未来运行编号或自引用 commit。

### Stage 5 / S5-06 — Board, Character & Input Presentation Design — FROZEN (historical design entry)

- Elio 已接受 S5-06 Design Review、Attack Review 与 corrected design；四项 Attack finding 的完整可恢复修正和实现验收矩阵见 `docs/16_S5-06_Board_Character_Input_Presentation_Design_Contract.md`。历史 Design Freeze 已完成；本段当时的 Implementation 入口由上方实际 PASS / CLOSED 状态取代。
- 桌面棋盘主点击永远 Move、次键永远 Flag；可见 Flag 按钮仅操作明确显示的目标，不改变鼠标语义。一次原生激活至多一次提交：同目标多击、contextmenu/pointer/click 重叠及键盘重复不能产生第二个同步提交；不同目标的下一次激活可立即处理，不用全局时间锁。触摸模式单独明确显示，不声明 Stage 6 移动端认证。
- DOM 是唯一棋盘输入面；DOM 与 Phaser 共用一个棋盘展示矩形、原点、cell size 和行优先坐标。Scene/DOM 只消费脱敏、可丢弃的已提交 ViewModel；未知 Safe/Mine 的视觉、ARIA、hover 和交互不可区分。当前格数字仅来自可信 query，0 为安全反馈，revealed-mine occupancy 不显示数字；动画不触发任何玩法/Save。
- S5-05 Game reload 缺陷已在独立限定修复 PR #74 解决，合并 main `4a6f5702c8a0201f67a340d24ec9aec54f1ef4c2`。Game + account-only 的 committed reload 转 Home，unavailable/corrupt 转 Recovery；原 Attempt 仍在则 Game 有效，路由协调零 mutation。Protocol §7.1 的原因、影响、schema/migration=none、回归和 rollback 见新合同 §6；这是已验证依赖，不是 S5-06 新实现。PR #74 branch Linux `38001381123`、PR Linux `38001813254`、main Linux `38002036037` 均 Success，独立只读 Reviewer PASS；Windows 本地 Playwright 因端口 `EACCES` 未完成，不能写作本地完整 PASS。
- 本次仅新增 S5-06 设计合同并同步本状态文档；production/tests/config/Save 变更为 0。Review、branch/PR/main CI 与最终 Recovery 的证据须取实际合并记录，不预填未来编号或自引用 closeout SHA。已知 localStorage 非 atomic CAS、单生产关卡、浏览器原生事件差异及 Phaser bundle warning 均未改变。

### Stage 5 / S5-05 — Navigation & Non-gameplay Pages Implementation — PASS / CLOSED

- Docs-only Formal Closeout PR #73 已合并 main `ffbf389bbd49584f9e8cde8da8219c9bc73293cf`，对应 main Linux Quality `37853564210` Success；S5-05 正式 PASS / CLOSED。其后限定 PR #74 仅修复 Game route reload 缺陷，并不重开其他 S5-05 功能。

- 原 implementation PR #71：task head `d5003ec8da50a902a60ce00908d2cfb9a7acd228`，合并 main `eaaeacb386bf8d0c209e0d559f6c9046d4a9ebb7`。独立审查发现：另一标签页提交新 Attempt 后，原标签页留在 Shop 并 reload committed authority 时，路由可能仍显示 Shop；购买命令虽受 account-only 生产规则保护，展示违反冻结合同。本缺陷由限定修复 PR #72 解决：implementation commit `b3a8decc7922ddfcb23c3071e169b4b849c3e523`，合并 main `bf4b83eae7ea570a153a70010afb3788d6e1ac53`。
- PR #71 的 Home、关卡选择、Game 返回、Shop、Settings、Feedback、Recovery、可信 catalog、多关两次 guarded commit、历史缺失 catalog Attempt 与单 session/adapter/Shop control 由实际 source、`tests/unit/systems/presentation/navigation-control.test.ts`、`tests/integration/s5-05-navigation.test.ts`、`tests/e2e/navigation.spec.ts` 检验。普通导航不暗中 abandon/dismiss；Next/Replay 不拆成选关流程；Feedback 仅用户主动 mailto，Settings 展示已提交 Save v4 值。
- PR #72 的统一 reload reconciliation 在投影/渲染前检查已重读权威：Shop + account-only 可保留；Shop + active/pending/failed/won Attempt 退出至 Home；corrupt/unavailable 进入非破坏性 Recovery。Shop 退出仅取消 purchase-owned retained envelope 并维持 receipt-disarmed，未误取消其他操作、未自动再买或提交 Save/gameplay。新增根级测试的 7 个路由断言在修复前失败、修复后通过；真实双标签浏览器测试证明另一标签页提交 Start 后 Shop reload 退出且 committed head 不变。
- 已核验 implementation branch/PR/main Linux Quality：PR #71 为 `37846222101` / `37846514749` / `37846748043` Success；PR #72 为 `37850632365` / `37850853740` / `37851091464` Success。PR #72 main gate 包含 Architecture、TypeScript、build、939 Unit、237 Integration、9 Playwright，全部 PASS；独立只读 Reviewer 对 PR #72 diff/scope/tests PASS。Windows 原样 `npm run quality` 的 Architecture、TypeScript、Unit、Integration、build PASS，但 Playwright 服务绑定 `127.0.0.1:5173` 报 `EACCES`；不得写成本地 full PASS。正式权威 Linux Quality 已成功。
- 保持 Stage 0–4 frozen contracts、单一 production Runtime/Account、Save v4 版本/reader/writer、Stage 2 guarded persistence、production catalog 与 S5-02–S5-04 语义不变。本 closeout 只改本状态文档，不修改 production/tests/config/Save。已知限制不变：localStorage 无 atomic CAS；仅一个 production Level，跨关成功靠共享受控 test catalog 验证；Windows Playwright 端口环境问题与 Phaser >500 KB bundle warning 仍为观察项。本 closeout 自身的 Reviewer/PR/CI/Recovery 以实际 Git/CI 记录为准，不预写未来运行编号或自引用 commit。

### Stage 5 / S5-05 — Navigation & Non-gameplay Pages Design — FROZEN (historical design entry)

- Elio 已接受 Design Review、Attack Review 与最终 Design Correction；可恢复的完整设计、路由矩阵、Protocol §7.1 记录和未来实现验收矩阵见 `docs/15_S5-05_Navigation_Non_Gameplay_Design_Contract.md`。合同 PR #69 已合并于 main `9b24fef5268ce7662237752882a325628e069535`；该 PR 仅新增此设计文档，无 production/tests/config/Save 修改。
- 四项 Attack 边界已修正：Shop 仅 account-only 可进入；退出 Shop 时 purchase-owned retained envelope 与 receipt-disarmed 授权闩锁协同，不留下失效 Retry、不误取消其他操作、不暗中重新授权；普通跨关选关锁定目标与 observed revision/runId、纯预检、明确确认、两次分离的 guarded commit，第一次前及第一次成功后均用 production `session.reload()` 检查真实 committed authority，遇并发新 Attempt 停止并显示实际状态，崩溃后不自动 Start；关卡列表与 production mutation 共用可信 catalog 和 `getLevelAccess`，UI 无隐藏 Reward/config/unlock 规则，受控多关测试使用同一测试 catalog，不新增生产关卡。Next/Replay 继续原有原子命令。
- 单 production session/adapter/Shop control 跨 route/Scene 生命周期保留；Settings、Feedback、历史缺失 catalog Attempt、非破坏性 Save recovery、精确 retry/reload/uncertain 和 post-commit projection 均按既有冻结合同。S5-06 管 board gesture，S5-07 管完整 terminal/tutorial 表现，S5-08 管 audio；本设计不扩展 Save v4、Shop 产品事实或 Stage 6。
- 设计候选审查证据：独立只读 Reviewer **PASS**，其指出的 cached `read()` 与并发 Attempt 精度缺口已在最终提交 `cc28be03ceb6820ac13cc46879bdcf7a227bcf6c` 修正并复核；branch Linux Quality `37842016069`、PR #69 required Quality `37842214223`、合并 main Linux Quality `37842476169` 均为对应提交 Success。Windows 本地完整 `npm run quality` 两次均通过 Architecture/TypeScript、907 Unit、235 Integration 与 build，但 Playwright 因本机 `127.0.0.1:5173` `EACCES` 未能启动；不得记为本地 full PASS，Linux full Quality 为权威门禁。本状态 closeout 自身的 Reviewer/PR/main CI 与最终 Recovery 须另按 Git/CI 事实核验，不能由上述设计合同 PR 代替。
- 历史设计收尾仅修改本文件；其 protected merge、main Linux Quality 与最终 Recovery 门禁已经完成，S5-05 Design 已 FROZEN。此段当时的 Implementation 入口由上方实际实现与当前唯一下一行动取代。

### Stage 5 / S5-04 — Persistent Settings/Tutorial Implementation — PASS / CLOSED

- 已接受 implementation：PR #67 合并到 protected main `e7a7a5a2192d96d0344924c52984a840535c25a7`；实现提交 `4a7cef4212d8aeff0b02d7fbb1850def75ef143e`，候选保全测试提交 `c9bb6efeedad9b54608b0e4ac0c2e497712c8f17`。PR diff 为 S5-04 Runtime/Save/presentation/architecture guard 与相应测试；本状态收尾不修改 production、tests、config 或 Save implementation。
- 单一 `Stage4GameState` 必填 `settings` 与 `tutorialProgress`；普通 gameplay、Shop、Reward、Item、Benben、terminal/lifecycle candidate 保留非默认事实。两个新命令完整保留 Account/Attempt，覆盖 account-only 和正常 active/pending/failed/won；历史 `legacy-excluded` 未经合法清除仍 `not-writable`。
- `CURRENT_SAVE_VERSION = 4`；production reader 对 v1/v2 走可信旧版迁移、对 v3 严格先验证后纯迁移、对 direct v4 严格验证。迁移读只读、不重写、不增 revision；直接 v4 不得伪造历史 trust。production mutation 经原有 lease/revision/A-B guarded authority 只映射/提交 v4，成功 commit 后才 publish；旧 v3 writer 仅为历史回归并拒绝 v4，不由 production entrypoint 到达。
- `settings-unchanged` 与 `tutorial-already-acknowledged` 不写 Save slot/head、不增 revision、不发布候选；stale revision/runId 先于 no-op 检查。storage/lease/uncertain/unknown 继续采用非破坏性、保守 reload/discard 政策；S5-02 public projection 与精确 copy-key 已同步。无 Settings/Tutorial 专用 localStorage key、第二 Runtime/Save authority，亦无 Settings UI、教程 overlay、audio 或 Stage 6 提前实现。
- 实现证据：实现阶段本地完整 quality 在仅用于测试且已还原的端口替代下为 Unit 907/907、Integration 235/235、Playwright 2/2，Architecture/TypeScript/build PASS；branch Linux Quality `37836075179`、PR required Quality `37836324673`、main Quality `37836509709` 均在对应提交 Success。独立只读 Reviewer 最终 PASS；新增 18 项非默认 settings/tutorial 候选保全矩阵 18/18 PASS。实际临时破坏共享 `replaceRoot` 的设置保留后该矩阵 18/18 FAIL，恢复源码后 18/18 PASS，mutation 未提交。本 docs closeout 本地原样 `npm run quality` 再次通过 Architecture/TypeScript/907 Unit/235 Integration/build，但 Playwright 因 Windows 系统保留端口 `5173` 报 `EACCES` 未启动；未修改配置，完整权威门禁以对应 Linux Quality Success 为准。
- 回滚限制：首次 v4 写入后旧 v3-only build 只能安全拒绝，不能作为直接回滚 writer；需经审查的前向兼容修复或独立批准的兼容方案，不得自动降级/覆盖。localStorage 非 atomic CAS 与 Phaser >500 KB warning 等既有风险不变。Docs closeout 的 Reviewer/branch-PR-main CI、Recovery 与最终 baseline 以对应 Git/CI history 为准，不预写未来运行编号或自引用 commit。

### Stage 5 / S5-04 — Persistent Settings/Tutorial Design — FROZEN (historical design entry)

- Historical Design entry superseded：下列“当前 production Save v3”“writer 尚未启用”仅记录 Design Freeze 当时的前置边界；S5-04 实际完成状态和唯一入口以上方 Implementation PASS / CLOSED 与“唯一下一行动”为准。
- 产品事实：只持久化 `musicEnabled`、`soundEffectsEnabled`，fresh 与 v1/v2/v3 legacy 默认均为 `true/true`；教程仅记录已实际确认/完成的九个语义里程碑，旧档默认为空，不从显示、关卡或奖励推断；MVP 无 reset，未来只读 replay 不清除进度或重复奖励。九个精确 ID、set-like 验证与 canonical writer order 见 `docs/14_S5-04_Settings_Tutorial_Persistence_Design_Contract.md` §4；S5-07 才定义实际教程交互。
- Runtime/authority：单一历史 `Stage4GameState` 根增加必填 `settings` 与 `tutorialProgress`，只在 fresh/validated legacy migration 赋默认值；普通 gameplay、Shop、Reward、Item、Benben、terminal/lifecycle candidate 必须结构性保留，设置/教程命令完整保留 Account 与 Attempt。禁止独立 Settings/Tutorial store、localStorage key 或第二 Runtime/Save 链。
- Save v4 设计：严格根 DTO、v1/v2 authenticated private migration、direct v3 strict-first 纯迁移、direct v4 strict validation；读迁移不写盘/不增 revision；首次真实 mutation 走既有 lease/revision/A-B guarded commit 写 v4，`sourceSaveVersion` 覆盖 1/2/3/4。直接 v4 不得伪造 `legacy-excluded`；历史受信终局可读但未合法清除前仍 `not-writable`，设置/教程写入不得暗中 dismiss/settle。详见 `docs/14_S5-04_Settings_Tutorial_Persistence_Design_Contract.md` §2。
- 一次性激活门禁：Runtime root、v4 validator/mapper、旧版 read dispatch、版本常量、reader、唯一 v4 guarded writer、mutation/session、S5-02 structural port/public projection 与架构写入可达性检查共同切换；不得生产 v3/v4 并行或 fallback writer。设计冻结不等于 v4 writer enabled；当前生产 Save v3 与 Stage 4 gameplay/economy authority 保持不变。
- 命令：`set-setting(key, enabled)` 与 `acknowledge-tutorial(milestoneId)` 复用现有 lease -> committed reread -> expected revision/runId -> pure rule -> guarded commit。`settings-unchanged`、`tutorial-already-acknowledged` 是精确 domain/no-op，lease 元数据可更新，但不写 Save/head/slot、不加 revision、不发布 candidate；central neutral copy + adapter read projection，不显示保存成功、不自动 retry/reload。invalid input 可复用 `invalid-request`，历史不可写复用 `not-writable`；stale/uncertain/unknown 保持 S5-02 保守政策。
- Protocol §7.1 已在 `docs/14_S5-04_Settings_Tutorial_Persistence_Design_Contract.md` §5 记录 reason、Stage 4 Runtime/Save 与 S5-02 presentation 受影响边界、迁移/版本、回滚及 Stage 1–5 regression/mutation 计划。首次 v4 写入后旧 v3-only build 只能安全拒绝，不可作为直接回滚 writer，不得自动降级/覆盖。Implementation 必须完成 §5 验证与 full quality/Reviewer/branch-PR-main Linux/Recovery；本 docs closeout 不冒充这些未来证据。
- 本次设计冻结只允许 authority docs，production/tests/config/Save implementation changes = 0。实际 Reviewer、PR/branch/main Linux Quality、Recovery 与最终 baseline 以 Git/CI 记录为准；不预填不存在的运行编号或自引用 commit hash。Stage 5 保持 IN PROGRESS，S5-05 不提前启动。

### Stage 5 / S5-03 — Functional Shop Implementation — PASS / CLOSED

- 已接受 implementation baseline：PR #64 merged main `1317f66f459925117375ef17a090dec8b31587a4`；implementation branch head `eef218361b9c0c722bb840a1bc66a0801ccea46d`。PR #64 仅含 S5-03 Shop core/config、production/presentation/UI 接线、architecture guard 与对应 tests；本 closeout 仅修改本状态文档，production/tests/config/Save 不变。
- 一个 declarative 价格源经验证后同值传入单一 production session 与 presentation：Lucky 1、Detection 2、Revive 4、Airplane 8 coin；每次购买只增一件，允许明确再次购买。Scene 只提交 Item identity，生产规则查可信价格；仅 account-only 可购买。完整 Account candidate 原子扣币/增库存并保留其他 Account facts，经既有 Save v3 guarded persistence 成功后才 publish；invalid config 非破坏性禁用 Shop，且不先获取 writer lease。
- Exact Shop reasons/copy 与冻结合同一致；未知理由、uncertain commit、`commit-persistence-commit-failure` 延续 S5-02 保守策略。Shop-only `ready -> submitting -> receipt-disarmed` 阻止同次激活、双击与键盘重复；只有独立“再买一次”才能重新购买，展示从已提交 authority 重新投影。无 ShopState、第二套 economy/save authority、Save v3 schema/version 变更、S5-04 或 Stage 6 提前实现。
- 验证证据：PR #64 合并前独立只读 Reviewer PASS；本地完整 quality 为 Unit 895/895、Integration 202/202、Playwright 2/2 与 Architecture/TypeScript/Build PASS；branch Linux Quality `37353841103`、PR required Quality `37354052247`、main Quality `37354255985` 均 Success。S5-03 Implementation 的 mutation sanity 与测试范围见 PR #64；本次 docs-only closeout 的 Reviewer、PR/main CI、Recovery 与最终 baseline 以对应 Git/CI 证据为准，不预写结果。

### Stage 5 / S5-03 — Functional Shop Design — FROZEN / READY FOR IMPLEMENTATION

- Historical Design entry superseded：下方记录设计冻结时的实现入口与当时的代码状态；S5-03 实际完成状态及当前唯一入口以上方 Implementation PASS / CLOSED 和“唯一下一行动”为准。
- Elio 已批准四种商品与价格：Lucky 1、Detection 2、Revive 4、Airplane 8 coin；每次恰好一件、允许有意重复购买、库存无产品上限；余额不足须有 Shop-specific 提示且由生产规则独立拒绝。S5-03 Design Review、Design Correction、Attack Review 与 Final Design Correction 均已接受。正式设计与测试合同见 `docs/13_S5-03_Functional_Shop_Design_Contract.md`。本 docs-only closeout 不宣称购买代码已存在。
- 单一 declarative config 价格源由 composition root 经 core 纯验证器验证一次，同一 readonly validated catalog 供生产购买权威和 presentation 使用；core 不导入 config，Scene 只提交 Item、不提交价格。购买分支位于 `start` 后、通用 `no-attempt` 门禁前；仅 `currentAttempt === null` 且 `expectedRunId === null` 可购买。完整 Account candidate 原子扣币、增一件、保留其他所有账户事实，继续由 Save v3 与现有 guarded commit 先持久化再 publish。UI affordability 仅是建议展示，成功展示须从已提交权威重新投影。
- 新的可达理由仅为 `shop-requires-account-only`/`invalid-shop-item`/`insufficient-coins`（domain）和 `inventory-overflow`（technical）。中央 exact reason-to-copy 映射中 `insufficient-coins -> shop.insufficient-coins`；unknown 保守回退，uncertain commit 永不重放。错误 config 非破坏性禁用 Shop，`invalid-shop-configuration` **不是** production mutation reason。Shop-only、非持久化的 `ready -> submitting -> receipt-disarmed` 状态需独立“再买一次”动作才重新授权，防双击/键盘重复；不改变 S5-06 的一般浏览器/棋盘手势职责。
- Protocol §7.1 change control：reason 为 MVP functional Shop；受影响 frozen boundary 是 Stage 4 production mutation/Account candidate 以及 S5-02 semantic intent、result/copy/public projection 的加法扩展。Save v3 schema/version/migration、Stage 2 persistence chain 与既有 gameplay 语义不变；v1/v2/v3 Account purchase/reopen、完整 Account 保留、失败零写入、stale/lease/uncertain、重复激活及 mutation sanity 为 Implementation 门禁。回滚为经 review 的 scoped Git revert；已提交购买不自动退款或重定价。跨旧页面/新部署没有报价共识，不虚构 quoteVersion。历史 Stage 4/S5-02 PASS 不能误写成当时已有 Shop。
- 本 Design Freeze 只修改 authority docs；production/tests/config/Save changes = 0。closeout 的独立 Reviewer、PR/branch/main Linux Quality、Recovery 与最终 baseline 以真实 Git/CI 记录为准，不预填编号或 hash。S5-04 settings/tutorial 产品事实仍待其 Design；本次不发明。

### Stage 5 / S5-02 — Presentation Foundation Implementation — PASS / CLOSED

- 人工批准本收尾；accepted implementation baseline 为 PR #61 merged main `8e207dd2b637c36d5d7c6276173300a29c1dc3a3`，task implementation commit `122957b199fcc6800bdf058c8efd9913d2e48c80`。PR diff 仅含 S5-02 presentation/bootstrap/copy foundation 与相应 tests；本 closeout 不修改 production/tests/config。
- 单一 production session 由 bootstrap 创建，presentation-owned narrow structural port 注入 adapter；bootstrap 负责 sanitized facts 到 pure ui projector 的合法交接。raw Runtime、隐藏 Mine/Reward/seed/runId 与可变权威引用不进入 ui/Scene；Stage 4 Runtime、Save v3、persistence authority 不变。
- Semantic intent 在 dispatch 时捕获权威 revision/runId 与分离的 runId/generation/Detection 技术事实；browser Crypto 仅在 bootstrap，writer identity 仍属 persistence。安全熵失败不使用 `Math.random` fallback。exact-string reason policy 中 unknown 保守 discard/reload、`commit-commit-outcome-uncertain` 永不 replay；`commit-persistence-commit-failure` 未获得穷尽 pre-head promotion 证据，整类保持保守 discard/reload。
- 验证：S5-02 targeted tests 18/18 PASS；本地完整 quality 为 Unit 890/890、Integration 193/193、Architecture/TypeScript/Build/Playwright PASS。临时 uncertain-retain mutation 使针对性测试 FAIL，恢复后 PASS，mutation 未提交。独立只读 Reviewer PASS 并复跑 typecheck 与 targeted 18/18。branch Linux Quality `37315604035`、PR required Quality `37315991997`、main Quality `37316301470` 均 Success。最终本 docs-only closeout 的 Reviewer/PR/main Quality 与 Recovery 证据以对应 Git/CI 记录为准，不预写结果。

### Stage 5 / S5-02 — Presentation Foundation Design — FROZEN / READY FOR IMPLEMENTATION after closeout gates

- 已人工接受 Design Review、Attack Review、Design Correction 与 Final Design Correction；冻结合同见 `docs/12_S5-02_Presentation_Foundation_Design_Contract.md`。本次仅 documentation/governance closeout，production/test/config changes = 0；实际 closeout PR、Reviewer、branch/main Quality 与最终 baseline 由 Git/CI 证据恢复，不在正文预写编号或哈希。
- 冻结实现边界：presentation-owned narrow structural session port；bootstrap-only 适配单一 production session 与 sanitized facts -> pure ui projector handoff；systems/presentation 不导入 persistence 或 ui，ui 不导入 systems，raw Runtime 不进入 ui/Scene。TypeScript 完整结构兼容加运行时白名单/秘密字段测试是必需门禁。
- Semantic intent 于 dispatch 捕获权威 revision/runId，形成深度不可变 operation envelope；runId、generation、Detection entropy 与 writer identity 分离。安全熵失败进入非破坏性 unavailable，不用 `Math.random`。S5-06 负责浏览器 gesture/double-click 解释；S5-02 负责 unresolved submission 不生成第二 envelope。
- 当前 production-session observable reasons 必须按 `docs/12...` 的完整逐字清单分类，涵盖 commit safety、envelope retain/discard、retry usefulness 与 reload/recovery；禁止 prefix 分类。未知原因保守 discard/reload；`commit-commit-outcome-uncertain` 永不 replay；`commit-persistence-commit-failure` 仅在所有来源有穷尽 pre-new-head 证据时可条件保留，否则整类保守 discard/reload。
- 不改变 Stage 4 Result API、Runtime/Save/persistence authority、Shop、settings/tutorial 或 Stage 6。S5-03/S5-04 的 Elio 产品决策仍各自在其 Design 阶段请求，不阻塞本设计冻结。

### Stage 5 / S5-01 — Presentation Architecture Design — PASS / CLOSED after closeout gates

- 已人工接受 Design Review、Attack findings 与 corrected design；本 documentation-only PR 经 full quality、独立只读 Reviewer、branch/PR/main Linux Quality 与 Recovery Test 全绿并合并后，S5-01 正式为 **PASS / CLOSED**。不设置 S5-01 Implementation phase；门禁前仅为 closeout candidate，不虚报完成证据。
- 可恢复冻结正文：`11_Stage_5_Presentation_Architecture_Contract.md`。单 production session、application adapter、稳定不可变 operation envelope、dispatch-time revision/runId、保守 retry/reload/discard、commit-before-presentation、纯 disposable ViewModel、既有 ui imports、集中 copy keys、导航/authority 与非破坏性恢复边界均正式记录。
- Stage 5 sequence：S5-02 bridge/envelope/views/copy foundation -> S5-03 Functional Shop Authority & Presentation；S5-04 Persistent Settings/Tutorial Contract & Foundation -> S5-05 navigation -> S5-06 board/character/input -> S5-07 Item/Reward/Benben/terminal/tutorial -> S5-08 animation/audio/copy -> S5-09 integration/freeze gate。准确依赖见合同 §7；内部 slices 不新增产品 Task。
- Elio 产品决定延后：Shop offerings/prices/quantity/insufficient-funds 首次在 S5-03 Design 请求；settings/tutorial exact persistent facts 首次在 S5-04 Design 请求。两者须现有 frozen-boundary/versioned-persistence change control，不阻塞 S5-01/S5-02，不建立第二保存链。
- 本 Task production/test/config changes = 0；Stage 0–4 frozen tags/behavior、Save v3 与 production Runtime 不变。真实 Reviewer/CI/merge baseline 由本 closeout PR/Git history恢复；不把 S4-09 的旧验证当成本次证据。

### Stage 4 / S4-09 — Compatibility Integration Gate Implementation — PASS / CLOSED

- Final evidence：implementation commit `c889c90c232cbd7bda8fb198a04aadf5ae4731ed`，PR #57，merged/final main baseline `2505811928b592f70a46cb7785b4792e2a525925`；production source changes = `0`，仅新增/增强 compatibility evidence 与 production write-reachability guard。
- Gate closure：冻结 C1–C14 matrix 全部由 `docs/10_S4-09_Compatibility_Evidence_Matrix.md` 中明确分类的既有引用、新增 integration、实际 mutation 与 behavior-only evidence 闭合。rich v1/v2/v3、fresh、legacy、Benben/temporary resource、Reward/terminal、并发/失败/恢复及 obsolete-v2-write reachability 均保留单一 Stage 4 Runtime/Save v3 authority。
- Mandatory compatibility：production session 已证明 historical missing-catalog Attempt 可恢复、依赖 current catalog 的 replacement 明确拒绝且不污染 authority、适用终局可合法 dismiss；historical one-time Reward 与 Account `oneTimeClaimIds` 在 mutation/reopen 后同步且 claim ID 不重复。
- Validation：Targeted `28/28`；Unit `878/878`、Integration `187/187`、Playwright `1/1`，Architecture/TypeScript/Build/full quality PASS。Independent Reviewer PASS；branch Linux `Quality` run `36552845849`、PR required run `36552975032`、main run `36553126950` 均 Success；Reverse Scan 与 Final Recovery Test PASS。
- Final boundary：Production 继续使用单一 Stage 4 Runtime/full Account、Save v3 writer 与 Stage 2 guarded A/B/lease/revision infrastructure；v1/v2 仅为 strict read-only migration source，obsolete v2 write paths 不可从 production roots 到达。localStorage 无 atomic CAS/绝对 mutex、second ownership verification 只缩小 race window、Phaser >500 KB warning、Reward farming 风险与当前仅一个 production Level 等既有已批准限制不变。
- Stage result：S4-09 是正式 Stage 4 最终兼容门禁；其通过满足 Development Protocol 的功能与证据条件。Closeout 文档合并、main Linux Quality、Recovery Test 全绿后，以 annotated tag `stage-4-frozen` 指向该最终 main closeout commit；标签存在且指向包含本段的已验证提交时，Stage 4 正式为 **FROZEN / PASS**，标签创建前仅为 **FROZEN CANDIDATE**。`2505811928b592f70a46cb7785b4792e2a525925` 保留为最终 implementation baseline，不用正文伪造自引用 closeout hash，不得移动或覆盖 frozen tag。Stage 5 只开放上方 S5-01 Design Review，不在本 closeout 启动。

Historical entry superseded：上段 S4-09 closeout 当时的 S5-01 Design Review entry 已由 S5-01 accepted design closeout 取代；S5-02 Design/Implementation 也已完成，当前唯一入口以上方“唯一下一行动”为准。

### Stage 4 / S4-09 — Compatibility Integration Gate Design Review — PASS / CLOSED

- 定位：S4-09 是已激活 Stage 4 production authority 的 compatibility/integration gate，不新增玩法、Level、Item、Reward、economy、UI、Runtime 或 persistence authority。现有充分 unit/dormant/integration/mutation evidence 必须引用复用，并明确区分“existing evidence referenced / new integration evidence added / mutation actually injected / behavior-only coverage”。
- 冻结 matrix：C1 fresh/no-save -> Start -> v3 revision 0 -> reopen；C2 rich v1 Attempt read-only migration -> legal mutation -> v3 N+1；C3 rich v2 Attempt（Board/position/items/inventory/phase/provenance）-> mutation -> reopen；C4 legacy terminal 只允许合法 dismiss/Retry/replacement 后写 v3；C5 rich v3 exact restore/continue 且 one-time Reward `oneTimeClaimId` 与 Account `oneTimeClaimIds` 始终同步、不重复 claim；C6 third settled Failure -> Benben eligibility -> reopen -> Claim；C7 temporary card -> temporary-first Item use -> reopen -> terminal expiry；C8 exploration -> Reward-before-terminal -> completion -> Replay；C9 two-session lease takeover/stale writer/reload；C10 storage/ownership/revision/runId failure 不 publish；C11 uncertain-head 不猜测、显式 reload；C12 malformed/invalid/future/revision-mismatch 不当 no-save、不 reset/write；C13 mixed A/B committed legacy backup -> first v3 N+1 且不提升裸 slot；C14 从 production roots 做 obsolete v2 **write** reachability gate。
- Historical catalog compatibility：必须额外覆盖一个已保存 Attempt 的 `levelId` 已不在当前 catalog：restore 仍合法；适用 phase 可合法 dismiss；Restart/Retry/Replay/Next 等需要 current catalog/config 的 replacement 明确拒绝且 authority 不受污染。不得为了测试新增 production Level。
- Reachability clarification：C14 只禁止 obsolete v2 mutation/write wrappers、`commitCandidateSaveV2` 与 fallback/parallel v2 writer 从 production roots 可达；不得误禁 current v3 production path 正当复用的 Stage 2 committed-read、lease/revision、A/B snapshot/head 与 migration infrastructure。旧 v2 modules 可继续作为 frozen historical regression/test surface。
- Engineering slices：若需要，可按 compatibility boot（C1–C5/C12–C13）、lifecycle/economy composition（C6–C8）与 authority/recovery（C9–C11/C14）组织同一个 S4-09 Task；不得拆成独立产品 milestone。production source 默认零修改；发现真实缺陷即 `BLOCKED` 并单独报告，不在 gate 内顺手修复。
- Acceptance：新增证据必须以真实 `createProductionStage4Session`、Save v3 mapper、Stage 2 guarded persistence 与 reopen/reload 为主；现有充分证据不重复。完整 Stage 1–4 regressions、architecture/typecheck/build/Playwright/quality、目标 mutation sanity、production write reachability scan、Independent Reviewer、branch/PR/main Linux Quality 与 Recovery Test 全绿后，才可判定 S4-09 Implementation PASS。
- Design Review evidence：repository reality sync 为 main `50228d2e38db58a45b9899016c578142e10b9d5a`、clean；相关 production/dormant/migration/architecture 定向验证 5 files、84/84 PASS。未发现产品语义冲突或需 Elio 决策的问题。
- 唯一入口：**Stage 4 / S4-09 — Compatibility Integration Gate Implementation**。不得开始下一 Stage。

### Stage 4 / S4-08.4 — Atomic Production Runtime / Save v3 Activation Implementation — PASS / CLOSED

- 稳定实施证据：task implementation commit `81c5b45b8f7802b418db9c06489244b849bfce2e`，PR #54 合并后的 final main baseline 为 `3b9e72e7d780806bd1e666dce3e282ab3db384d0`。Production composition root 现持有单一 live Stage 4 session；`GameState { account, currentAttempt }` / full Account 是 production Runtime authority，候选只在 guarded persistence commit 成功后发布。
- Writer/version：`CURRENT_SAVE_VERSION = 3`，唯一 production writer 为 explicit Save v3 mapper -> first ownership check -> committed-authority reread/revision gate -> second ownership check -> Save v3 validation/serialization -> Stage 2 A/B snapshot/head commit。旧 v2 command/writer modules 仅为 frozen regression/legacy tests 保留，不由 `src/main.ts` 或批准的 production facade 导入或到达；不存在 parallel/fallback production writer。
- Reader/compatibility：production read path 支持 no-save、strict v1/v2 read-only migration 与 strict v3 reconstruction。v1/v2 load 不回写、不增 revision、不重新生成 Board/Reward/Benben；第一次真实 mutation 才写 v3。`legacy-excluded` 仍只能来自可信旧版本迁移，direct/head/backup v3 不得伪造，mapper 仍拒绝不可写 legacy Runtime。
- Atomicity/failure：production mutation 统一执行 committed-authority reread、expected revision/runId 校验、完整 candidate composition、Save v3 mapping、lease 两次 ownership verification、A/B commit、commit-success publish。stale revision/runId、lease/ownership loss、validation/storage failure 均不发布候选；new-head-write 结果不确定时返回 `commit-outcome-uncertain` 且不发布候选、保持当前内存 session 不变，调用方必须显式 `reload()`/fresh read 后才能判断 persisted authority 并决定是否重试，不宣称自动恢复或回滚。
- 验证证据：本地 Architecture/TypeScript/Build PASS；Unit 877/877、Integration 181/181、Playwright 1/1 PASS。独立只读 Reviewer 在发现并复验 production composition-root 与旧 v2 reachability 问题修正后给出 PASS；branch Linux `Quality` run `35642518513`、PR required run `35642658980`、main run `35642854991` 均 Success。architecture guards 已从“writer 未启用”改为“单一 Stage 4 session + v3 guarded writer 已正确接线”的正向/反向护栏。
- 边界与限制：Stage 2 localStorage best-effort lease、无 atomic CAS/数据库级互斥的限制不变；second ownership verification 只缩小 race window。历史 v2 模块仍 source/test-callable 以保留冻结回归，但不是 production entrypoint。Phaser UI 仍为现有表现层基线；S4-08.4 未实现新玩法、UI 或 S4-09。
- 回滚：首次 production v3 write 后不得部署 v2-only writer、降级 Save 或自动覆盖数据；发现问题时保留 persisted authority，通过兼容性修复/前滚 PR 处理。代码回滚若不能读取已产生的 v3 存档，不构成安全回滚方案。
- Historical Recovery superseded：本 S4-08.4 Implementation closeout 当时的 S4-09 Design Review entry 已由上方 S4-09 Design PASS/CLOSED 取代；当前唯一入口以上方“唯一下一行动”为准。

### Stage 4 / S4-08.4 — Atomic Production Runtime / Save v3 Activation Design Review — PASS / CLOSED

- 设计结论：基于 S4-08.1/2/3 dormant 实现及 Addendum §10、§13–15，原子切换设计可实施，但 dormant tests/seam 不等于 production readiness。本 Design closeout 仅更新本状态文档；production、tests、config 与 Save version 均不变。
- 唯一权威：一次受控 activation 将 production Runtime/full Account 收敛到 `{ account, currentAttempt: AttemptState | null }`；v1/v2/v3 reader、全部 mutation entrypoints、真实 Stage 2 lease/revision/A-B guarded commit、唯一 Save v3 writer 与 `CURRENT_SAVE_VERSION=3` 必须同一实施 PR 完整切换。旧 v2 mutation writers 不得由任何批准的 production entrypoint 到达；不可保留并行/fallback writer 或第二套 Account truth。`src/main.ts` 当前未装配玩法，故门禁还必须审计实际对外 production command surface，不能仅凭 main import 扫描断言安全。
- Reader/compatibility：no-save 纯建 `INITIAL_ACCOUNT` + null Attempt，不写盘且不等于 committed revision 0；v1/v2 严格验证并只读纯迁移，v3 严格验证/重建。load/refresh 不增 revision、不生成 Board/Reward/Benben、不补 completion/terminal。可信旧版迁移的 `legacy-excluded` 可只读恢复，但 direct/committed/backup v3 必须拒绝，mapper 不得写出该状态；仅合法 dismiss、Retry 或 replacement 清除后可首次提交 v3。迁移旧版时首次真实 mutation 才允许 v3 write。
- Writer/失败边界：`intent + expectedRevision + expectedRunId|null -> reread committed authority -> validate/compose full candidate -> explicit v3 mapper -> real guarded commit -> publish`。fresh 仅 null→0、已有 N 仅 N→N+1；lease 两次 ownership verification、runId/revision gates 与 Stage 2 head commit point 保持。commit 前失败不得 publish；head 已提交而 publish/crash 发生时以重开读取的新 persisted authority 为准；head write 结果不确定时不得盲目重试或发布，先重读并明确结果。storage-valid payload 仍需 semantic validation；corrupt/unsupported 不得当 no-save。
- Implementation acceptance：证明 fresh/v1/v2/v3/account-only/legacy/mixed-version A/B 读取与首次 v3 write；完整 Start/Abandon/dismiss/Restart/Retry/Replay/Next/Flag/movement/Lucky/Detection/Airplane/Revive/Claim/Failure production entrypoint 切换；Reward-before-terminal、Item/Benben facts 无损、refresh/reopen、stale revision/runId/lease、ownership loss、storage failure、commit 前/中/后 crash、publish failure、旧页 v2 写入拒绝。更新 architecture guards 和现有 Stage 4 production-isolation tests 为“完整激活且无双写”护栏，不可只删除旧护栏。完整 quality、独立 Reviewer、PR required checks 与 main Linux Quality 全绿后才可认定 Implementation 完成；不得单独合并任何半激活切片。
- 已知风险/回滚：当前 dormant executor 的 commit seam 尚未绑定真实 Stage 2 guarded coordinator；现有 v3 migration 对 v2 dispatcher 的依赖使直接 bump version 可能形成循环，须保持无环严格分发。localStorage 仍只有 best-effort single-writer、无 atomic CAS。首次真实 v3 提交前可回滚代码；提交后不可盲目部署 v2-only writer、回退 Save 或自动覆盖数据，应保留存档并采用兼容性修复/前滚方案。实施属于 frozen-boundary change，按 Protocol 记录原因、影响、兼容性、migration/version 与回归证据。
- Historical Recovery superseded：本 S4-08.4 Design closeout 当时的 Implementation entry 与 writer-not-yet-active 状态已由后续 S4-08.4 Implementation 及上方 S4-09 Design PASS/CLOSED 取代；当前唯一入口以上方“唯一下一行动”为准。

### Stage 4 / S4-08.3 — Dormant Full Mutation & Lifecycle Orchestration Implementation — PASS / CLOSED

- 稳定 main baseline：`7576aad0a947bf201ec5d9b481aaf73cc6142909`；PR #51 已合并。Dormant orchestration 已实现，但 production Runtime/Account/reader/entrypoints 未切换，v3 writer 未启用，`CURRENT_SAVE_VERSION=2`。
- Mutation evidence：`docs/10_S4-08-3_Mutation_Evidence_Matrix.md` 将此前无法恢复的“A–AQ”标签解析为 26 项可追溯错误类别，并如实区分实际 mutation 击杀与仅有测试覆盖；不虚构 43 项清单。新增 S4-08.3 integration 54/54 PASS；Independent Reviewer 复核实际 diff、冻结合同与矩阵后 PASS。
- Quality：本地 Architecture/TypeScript/build/Playwright PASS，Unit 883/883、Integration 164/164；任务分支 Linux `Quality` run `35628793045` Success，PR Linux `Quality` run `35629132825` Success，main Linux `Quality` run `35629465095` Success。生产行为不变，S4-08.4 才允许原子 activation。
- 回滚：如需撤销本 Task，走受控 PR revert S4-08.3 实现/收尾提交；不得 `reset --hard`，且不得把历史 v3 dormant fixture 当作 production authority。

### Stage 4 / S4-08.3 — Dormant Full Mutation & Lifecycle Orchestration Design Review — PASS / CLOSED

- 人工验收：`PASS — S4-08.3 MUTATION/LIFECYCLE CONTRACT READY`；包含初始 Design Review 及 waiting/phase、historical null provenance、Replay/Next 三项修正，不能只用旧版矩阵。Design closeout 仅改治理文档；production/tests/config changes = 0。S4-08.3 将首次组合 Stage 2 committed authority、dormant Stage 4 Runtime、lifecycle/gameplay/Item resources/Reward/Victory/terminal/Benben/temporary cards 与 persistence failure semantics；merge 后仍不接 production，S4-08.4 才能 cutover。
- Future mutation authority：`intent + expectedRevision + expectedRunId|null + required stable creation facts -> read committed Stage2 authority -> dormant Stage4 reader -> exact revision/runId gates -> pure domain composition -> full Stage4 GameState candidate -> final aggregate validation -> Runtime-to-Save-v3 mapper -> narrow dormant testable commit boundary -> only commit success returns publishable Runtime`。UI/caller snapshot 不是 authority。Candidate 不等于 committed state；load/corruption/revision/runId/mapper/lease/ownership/storage/commit 任一步失败保留旧 committed authority，failure 不带 publishable candidate。
- No-save/identity：no-save 不等于 committed revision 0；`expectedRevision=null`、account-only `expectedRunId=null`、首次成功 revision 0；corrupt/invalid 绝不当 no-save 或自动 fresh reset。Attempt command 的 expectedRunId 必须 exact-match committed Attempt，account-only 必须为 null；stale revision、stale runId、两者均 stale、null/Attempt 错配、replacement 后旧 runId 均先重读 committed authority 后拒绝。Stable ID 只做 exact equality，不 trim。
- Creation/config：runId、new Attempt base/adopted seed、首次成功 Detection 所需 seed 等 creation facts 在同一 intent 中稳定，或来自现有可注入 deterministic authority；commit 失败后重试同一 intent 不重抽，不让 `Math.random()`、`Date.now()` 或 uncontrolled UUID 进入 pure orchestration。Caller 只可提供 target levelId/必要稳定事实，不可提供任意 Board/Reward config；配置来自 validated production catalog。
- Phase/position authority：`active` 不等于单一位置；W=`waiting`，O=`on-board`，M=`revealed-mine-occupancy`，P=`pending-mine-encounter`。Movement、Run-level Flag、Abandon、Restart、Airplane 对 W/O/M 合法；Movement/Flag/Airplane 在 P 或 terminal 拒绝；Abandon/Restart 在 P 仍合法、terminal 拒绝。Detection 仅 O/M；Revive 仅 P；Pending-to-Failure 仅 P；全部 attempt command 对 account-only 拒绝。Benben Claim 仅 W 且 `hasTakenStep=false`、同关 available、无现卡及 pure Claim 其它条件。Retry 仅 settled failed / trusted legacy failed；terminal dismiss 仅 settled/legacy won/failed；Start 仅 account-only。Automatic Lucky 是内部 composition，不是 public command。
- Waiting：Start 创建真实 active+waiting Attempt。首步 Safe/Mine movement、Flag、Airplane、Abandon、Restart 均需可达；满足条件可 Claim，不要求先移动。Waiting Airplane 不是 actual movement：非终局时 position=waiting、`hasTakenStep=false`；可探索 Safe/揭 Mine/领 Reward/直接 won；若未终局且 Claim 条件仍满足，仍可 Claim。Waiting Detection 拒绝，服从现有 pure rule。
- Start/level switch：Start 从 committed read/fresh bootstrap、null revision/run gate、catalog lookup/unlock/config/creation facts、Complete Attempt Factory、full candidate、map、commit 形成新 Attempt；有 Attempt 时不得 silent replacement。Active/pending 切换关卡先可做 harmless target prevalidation，再分别 commit Abandon 与 Start；若 Abandon 已成功而 Start 失败，account-only 是合法 authority。Abandon W/O/M/P 只清 currentAttempt，完整保留 Account，不算 Failure、不 settlement/refund/rollback Reward/restore Benben；temporary card 随 Attempt 消失。
- Replay/Next/dismiss：account-only 已完成关卡重玩通过普通 Start，UI 可称 Replay，但不建第二条 account-only Replay rule。Terminal Replay 为单次 atomic replacement，通常来自 settled won、目标为 same exact level 且 Account 有 exact completion；trusted legacy won 仅当 Account 独立已有该 completion 才可 Replay，legacy 本身不补 completion、Reward 或 entitlement。Next 同样 atomic replacement，仅 won terminal 且 immediate next catalog level 已由 committed Account + catalog order 解锁；trusted legacy won 只有 Account 独立允许才可 Next，不 retro-complete。当前 catalog 仅 level-001，故现在 Next unavailable；未来追加 level 按 catalog 推导，不硬编码永久末关。Replay/Next commit 失败旧 terminal 保留。Terminal dismiss 清 settled/legacy won/failed Attempt，不重新 settlement、计失败、领 Reward 或补 completion。
- Restart/Retry：Restart 仅 W/O/M/P；Retry 仅 settled failed/trusted legacy failed。均同关 new runId/new adopted seed/new Board/new Rewards/fresh RunItems/card=null，Account 保留；Retry 旧 Failure 不再 settlement，legacy 不 retro-settle；Restart 不计 Failure、不重置 Benben streak、不退款/回滚 claimed assets。与旧 Board 比较**实际 Mine coordinate set**，不得只比 seed。旧 provenance 非 null 时保持 Stage2 `(old.seed+1) mod 2^32` 起、最多 4096 次 deterministic bounded search 及 goldens；旧 provenance=null 是合法历史事实，不单独禁用 Restart/Retry，使用本次 intent 已验证的 stable new base seed 起最多 4096 次搜索，不伪造旧 seed 为 0。最终 adopted seed 同时驱动 Board 与 Reward，commit retry 不更换。历史 levelId 即使不在当前 catalog 仍可 load/refresh/dismiss；缺当前 config 时仅拒绝需创建新 Attempt 的 Restart/Retry/Replay/Next。
- Flag/movement/Reward：Flag 必须委托 `setRunFlagged`，changed 才写；illegal/unchanged zero-write，不发 Reward/terminal/资源且保留其它 Stage4 facts。Safe movement 委托 `moveCharacter`，比较新旧 Board，所有 newly explored Safe 先走 S4-06 Reward compatibility/Account assets/claims，再按已有 Victory authority 处理首次 won，同 candidate 写 completion、Benben win、`terminalDisposition=settled`、card=null；最后 aggregate validate/map/commit。已探索 Safe revisit 若合法可提交位置变化，但不重复 Reward。一次 mutation 多 Reward 必须原子处理；coin/item overflow、one-time inconsistency 或 Reward invalidity 全部拒绝，不部分发放；historical/direct v3 one-time Reward path 必须保留。Reward-before-terminal，最后 Safe Reward 不得漏。
- Mine/Lucky/Failure：Mine movement 先产生 canonical pending，可作内部 composition fact，再用 `encounter.occurredOnFirstStep` 判断 Lucky。首步且有匹配未消费 temporary Lucky 优先，否则 Account Lucky；适用时同 mutation pending->survival，不 commit 中间 pending。首步 Safe 不消费 temporary Lucky，之后不能触发，但卡可留到 Attempt 结束。Later-step Mine 即使有 Lucky 也不触发/消耗/阻止 Revive，提交 pending 而非 Failure。Failure 是独立 P-only action，不由 Revive拒绝/库存不足自动触发：pending->failed Run->S4-07R settlement probe->仅 roll boundary 根据 exact levelId/runId 派生 deterministic eligibility->settlement->Account Benben->settled terminal/card=null->validate/map/commit。unavailable streak `0->1->2->roll`；roll success available+0、failure unavailable+0；available/used 不再累计/roll。pending/Restart/Abandon/persistence failure 不计失败；同一 authority/intention retry 不 reroll；成功资格只产生 Account available，terminal 不造临时 card。
- Victory/Benben：首次 won 同 candidate 写所有新 Reward claims、exact completedLevelIds、Benben win、settled terminal、card=null；无独立 completion payout，旧关重复胜利不重复插入 completion，ID 顺序遵守既有 authority，不自行 trim/sort/normalize。Benben win：no record 保持 absent；unavailable streak->0；available/used 各保持；不 roll。
- Items：Detection 只 O/M，复用既有 target selection，优先 temp Detection，再 Account；成功揭一 Mine/必要时清 flag、usage+1、seed 恰推进一次，无 Reward/Victory/terminal；no target 不扣资源、不增 usage、不推进 seed/Account/card，也不 commit。Airplane W/O/M，temp 优先，usage 上限 1；合法无收益仍消耗并提交；resource/usage->Board transform->new Safe Rewards->Victory->completion/Benben win->settled/card=null->validate/map/commit。Revive P-only，temp 优先，再 Account；成功消耗一种来源、usage+1、复用 canonical survival、Mine reveal/occupancy，绝不触发 Failure/Reward/Victory；wrong phase/cap/no resource/stale/commit failure 不把 P 自动变 failed。四类 temporary card 仅 matching unconsumed 优先；mismatch/consumed 回退永久库存，temp success 只把 card.consumed=true，不双扣；普通 usage 照增，Lucky 无 usage counter。
- Benben Claim：W + `hasTakenStep=false` 且满足 pure Claim 条件，caller 不能指定 card type；同 candidate Account available->used、Attempt 生成 deterministic unconsumed card。失败保持 available+no card，同 Attempt 重试同一卡。Claim 与 first movement 基于同一 revision/runId 竞争，至多一个成功；另一个重读 authority 后 stale/timing reject，不建 Claim lock。Waiting Airplane 非终局后若依然符合条件，仍可 Claim。
- Legacy/writer：`legacy-excluded` 仅可信 v1/v2 migration 来源，不 retro-settle、不转 settled；mapper 拒写仍保留 legacy 的 candidate，不能 fallback v2、drop Attempt、auto dismiss。只能通过 terminal dismiss、failed Retry、具备 entitlement 的 Replay/Next 等 REMOVE/REPLACE 变为 non-legacy candidate 后写 v3。Refresh 不是 mutation：Stage2 selected authority->dormant Stage4 reader->reconstructed Runtime；no-save fresh bootstrap，零 map/write/revision increment/RNG/gameplay mutation。
- Dormant commit seam：S4-08.3 可建立极窄、production-unreachable 的 testable commit seam，优先复用 Stage2 A/B snapshot、lease、revision/ownership semantics；若需 test adapter 仅为 non-production Stage2-compatible harness，不建第二 coordinator/generic framework。merge 后仍 `CURRENT_SAVE_VERSION=2`、production Runtime/Account/reader/writer/Item wrappers/entrypoints/main.ts 不切、不 import dormant executor、v3 production save 不可达；S4-08.4 才作真实 production v3 guarded wiring。
- S4-08.4 cutover inventory：必须原子核对 single production Runtime root/full Account、v1/v2/v3 reader、v3 writer、CURRENT_SAVE_VERSION=3、全部 mutation entrypoints、Refresh、publish-after-commit、real Stage2 lease/second ownership verification/revision/A-B crash safety、旧 v2 writers 全不可达、architecture guards、Reviewer 与 main Linux Quality。当前 v2 paths 已知含 Lucky/movement、Detection、Airplane、Revive、Restart/Retry、guarded commit/coordinator；尚未 production 接线的 Start/Flag/Failure/Claim/Abandon/dismiss/Replay/Next 亦不可漏。
- S4-08.3 Implementation 测试/反向扫描门禁：一个受控 dormant PR、production behavior 0 change。覆盖 W 首步 Safe/Mine/Flag/Abandon/Restart/Airplane/win/Reward-before-terminal/非实际步/可 Claim、Detection waiting reject；null provenance load/Restart/legacy failed Retry、实际 Mine set、稳定 seed 与缺 catalog 只挡 replacement；account-only via Start、settled/legacy Replay entitlement、Next committed Account/catalog、当前末关/未来 catalog、旧 terminal 在 commit failure 保留；所有 gameplay、multi Reward/one-time/overflow/completion、Benben streak/roll/Claim/race、temp priority。每个实际 writing command（Start、Abandon、dismiss、Restart、Retry、Replay、Next、Flag changed、Safe movement、Mine pending、Lucky survival、Failure、Detection、Airplane、Revive、Claim）注入 commit failure；rejection/no-op zero write；stale revision/runId/both/old run after replacement；同 intent retry Start/Restart/Retry/Replay/Next 的 runId/seed/Board/Rewards、Failure eligibility、Claim card 均稳定。Mutation sanity 必须杀死既定 A–AQ 与新增 waiting lock、Airplane waiting reject、Flag/Claim 过严、null provenance禁 Retry、比较 seed 非 mines、重抽 base seed、account-only Replay 分叉、legacy auto-complete/无 entitlement Replay/Next、末关永远硬编码等错误；临时 mutation 全恢复。
- Mutation gate clarification（已由 PR #51 复核）：上条所引“A–AQ”在正式仓库和 Git history 中没有逐项定义，不得凭标签虚构 43 个 mutation。其可恢复、可审计的具体错误类别、原合同来源、对应测试及已执行/未执行状态，统一见 `docs/10_S4-08-3_Mutation_Evidence_Matrix.md`；该矩阵展开既有冻结合同，不新增玩法。Independent Reviewer 已按真实证据 PASS；未击杀项不得伪报已击杀。
- Historical Recovery superseded：本 S4-08.3 closeout 当时的 Design Review 入口及 production Stage3/v2/version2/writer-disabled 状态，均已由上方 S4-08.4 Design/Implementation 与 S4-09 Design PASS/CLOSED 取代；既有玩法与 Stage 2 persistence semantics 继续有效，当前 production/Next Action 以上方“唯一下一行动”及最新 S4-09 Design 段为准。

### Stage 4 / S4-08 — Atomic Runtime / Save v3 Activation Design Review — PASS / CLOSED

- 人工验收结论：`PASS — S4-08 ATOMIC ACTIVATION CONTRACT READY`。初次 Design Review 后发现 Attempt Factory/Runtime ordering 矛盾与 fresh/no-save bootstrap authority 缺口，已在 Design Correction 中修正；本节及 Addendum §13 是最终 authoritative Design。Closeout 仅修改 authority docs，production/tests/config changes = 0。
- Fresh authority：`INITIAL_ACCOUNT = { inventory: { lucky: 1, detection: 2, airplane: 1, revive: 1 }, coins: 0, completedLevelIds: [], oneTimeClaimIds: [], benbenByLevel: [] }`。No committed save 在内存中映射为该 Account + `currentAttempt=null`，不创建 fake Run、不写盘、不调 RNG。No-save 的 expected revision/runId 均为 `null`；首次成功写入 revision `0`，与“已 committed revision 0”严格区分。
- Production catalog：当前唯一真实 production level 为 stable ID `level-001`，Board `9×9`、`mineCount=10`、无 Obstacle；它是默认开放的首关且当前为 final level，允许 Replay、无 Next。Unlocked 仅由 catalog + `completedLevelIds` 派生，不持久化 `highestUnlocked`；后续追加 `level-002...` 不得改名 `level-001`。
- Reward production config：`level-001` 每个 new Attempt 固定生成 `2` 个 ordinary Reward，Safe-only、row-major candidates、without replacement、每坐标最多一个；无 one-time Reward，`oneTimeClaimId=null`。Payload 权重为 Coins/Detection/Revive/Lucky/Airplane = `50/20/15/10/5`，对应 amount/quantity 均为 `1`。配置超出 eligible Safe 数量必须拒绝，不 clamp/重复/自动减少。
- Reward compatibility：domain `reward-generation-v1`；adopted generation uint32 seed 通过 FNV-1a uint32 派生，domain 按 UTF-8 byte-length-prefixed encoding、seed 按 4-byte big-endian encoding；复用现有 Mulberry32/rejection-sampling `createSeededRandomSource`。单一 dedicated stream 的调用顺序固定为 partial Fisher–Yates coordinate selection -> payload selection，不推进 Mine/Detection/Benben RNG；所有算法、编码、顺序与 goldens 均为 compatibility-sensitive。Reward identity 仍为 `runId + coordinate`，无 rewardId。
- Runtime/reader/writer boundary：目标唯一 Runtime 为 `GameState { account, currentAttempt: AttemptState | null }`；Complete Attempt Factory 必须与正式 AttemptState 同阶段或更晚实现并返回真实 AttemptState，不得返回 DTO/临时 shadow aggregate。S4-08.2 的 v1/v2/v3 Stage 4 reader 保持 dormant；production reader/root/writer 只在 S4-08.4 一次切换。
- 修正后的唯一实施顺序：`S4-08.1 Level/Reward pure foundation -> S4-08.2 Stage 4 Runtime + fresh bootstrap + Complete Attempt Factory + v3 mapping/reconstruction -> S4-08.3 dormant full mutation/lifecycle orchestration -> S4-08.4 atomic production Runtime/reader/all entrypoints/writer/version activation -> S4-09`。S4-08.1/2/3 合并后 production 都仍必须是 Stage 3/v2；只有 S4-08.4 可以修改 `CURRENT_SAVE_VERSION` 并启用 v3 writer。
- First writable gate：full Runtime/account-only/initial Account、no-save bootstrap/revision/concurrency、production catalog/Reward config/goldens/isolation、real Attempt factory、explicit mapper/reconstruction/no-alias、v1/v2/v3 read-only reader/mixed-version A/B、全部 lifecycle/gameplay/economy/terminal/Claim mutation、revision/runId/lease/stale-write/persist-before-publish、无可达 v2 writer 及全部 quality/Reviewer/Linux gates 未全绿前，writer 不得 activation。
- Historical Recovery superseded：S4-08 Design closeout 当时的 S4-08.1 entry 已由下方 S4-08.1 PASS/CLOSED 取代；当前恢复与唯一入口以下方最新 closeout 为准。

### Stage 4 / S4-08.1 — Level Access & Deterministic Reward Generation Foundation — PASS / CLOSED

- 人工验收结论：`PASS — S4-08.1 LEVEL/REWARD FOUNDATION IMPLEMENTED`。Implementation commit `73b3673a9d6ac8cc1a386362d179647ca002b558`；PR #45；merged main baseline `55b79b3b3fc8593bb3e15da07a12286501a1979a`。这是 dormant/pure foundation，不是 production Stage 4 activation。
- Catalog/access authority：唯一 production level 是永久 stable ID `level-001`，Board `9×9`、10 Mines、0 Obstacles；当前为默认开放首关与 final level。其它关卡访问只由 catalog order + exact `completedLevelIds` 派生，completed 可永久 Replay，未知/padded IDs 不解锁；不持久化 `highestUnlocked`，Stable ID 只以 trim-nonempty 验证且存储/比较不 trim、normalize 或 case-fold。
- Reward authority：`level-001` 的 `rewardCount=2`，仅 ordinary Reward、`oneTimeClaimId=null`；Coins/Detection/Revive/Lucky/Airplane 权重 `50/20/15/10/5`、amount/quantity 全为 1。`nextInt(100)` buckets 固定为 `0–49/50–69/70–84/85–94/95–99`。eligible coordinates 仅 Safe、row-major、partial Fisher–Yates without replacement；先完成全部 coordinates，再按 selection order 抽 payload；不足时拒绝，不 clamp/重复/降 count。
- RNG compatibility：domain `reward-generation-v1`，adopted generation uint32 seed，domain 使用 UTF-8 uint32 byte-length prefix，seed 使用 4-byte big-endian，FNV-1a uint32 后复用既有 Mulberry32/rejection-sampling `nextInt`。Reward source 与 Mine/Detection/Benben eligibility/card 完全隔离，无 global RNG/`Math.random()`；domain、编码、hash、PRNG、bounded mapping、candidate/sampling/draw order 及 goldens 均为 compatibility-sensitive，禁止只更新 expected 静默改变。
- Reward lifecycle/compatibility：生成只属于未来 Start/Restart/Retry 的 new Attempt creation；load/migration/refresh/reopen/exploration/claim/terminal/Benben Claim 不生成。复用 canonical `RewardPayload`/`RewardState`，identity 仍为 `runId + coordinate`、无 rewardId；未改变 claim、one-time synchronization、claimed/explored、Safe-only 合同，现有 one-time 能力仍保留。
- Immutability/evidence：production catalog/config、coordinates、payloads 与 generated Rewards 均复制并 immutable，caller mutation 不污染 authority。Goldens覆盖 generation seed `0`、`123456789`、uint32 max 及真实 Stage 1 `level-001` Board composition，并锁住 derived seed、coordinate selection、payload draws/results 与 final Rewards。Architecture/TypeScript/Build PASS；Unit `844/844`、Integration `102/102`、Playwright `1/1`；Reviewer focused `86/86`；A–S 共 19 项 mutation sanity 全部被杀死且未进入 main。Branch/PR/main Linux runs `35505061641`/`35505171090`/`35505233532` 均 Success，Independent Reviewer PASS。
- Production/reverse scan：production 仍为 Stage 3 Runtime + Save v2，`CURRENT_SAVE_VERSION=2`、v3 writer disabled。没有 Account/Attempt/Stage4 GameState activation、fresh bootstrap、Complete Attempt Factory、Start、mapper/reconstruction、Stage4 reader、Save/migration/version/dispatcher/writer/persistence path 变化、Reward RNG state persistence、load-time generation或 Manager/Repository/Bus/Provider framework。
- Historical Recovery superseded：S4-08.1 closeout 当时的 S4-08.2 Design Review entry 已由下方 S4-08.2 Design PASS/CLOSED 取代；当前恢复与唯一入口以下方最新 closeout 为准。

### Stage 4 / S4-08.2 — Runtime Aggregate / Bootstrap / Attempt Factory / Save v3 Mapping Foundation Design — PASS / CLOSED

- 人工验收结论：`PASS — S4-08.2 RUNTIME/MAPPING CONTRACT READY`。Design Review 与后续 Legacy Trust / Account Isolation Correction 均已纳入本正式合同；本 closeout 只更新 docs/governance，未实施 Runtime、factory、mapper、reader、migration 或 writer。
- Dormant authority：目标 Runtime 为 `Stage4GameState { account, currentAttempt: AttemptState | null }`，Account 始终存在且最多一个 Attempt；null 是真实 account-only，不得伪造 Run/Board。Attempt 唯一拥有 runId、levelId、nullable historical provenance、Run、RunItems、Rewards、temporary card 与 terminal disposition；revision/slot/head/lease 不进入 Runtime。
- Account isolation/convergence：S4-08.2 可建立明确 dormant 的 full Account（inventory、coins、completed IDs、one-time claims、Benben），复用既有 inventory/Stable ID/Benben values；当前 Stage3 production Account shape 不得半激活。S4-08.4 必须原子提升 dormant full Account 为唯一 production authority，并删除或仅私有保留旧 shape 作 legacy/v2 interpretation detail，禁止永久双 Account truth。
- Fresh/migration：no-save 纯构造 `INITIAL_ACCOUNT`（inventory `1/2/1/1`、coins 0、其余数组空）+ null Attempt，不造 Save/revision/Run、不调 RNG/写盘；no-save 与 committed revision 0 严格不同。v1/v2 migration 保留旧 inventory，新增 facts 使用 migration defaults，Rewards=[]、card=null、缺 provenance 保持 null，绝不注入 fresh bonuses、补 Reward 或 retro settlement。
- Complete Attempt Factory：只消费 validated level、exact runId、adopted generation provenance/seed，按 adopted seed 先生成真实 Board，再 canonical Run/RunItems，再以同一 adopted seed + final Board + level Reward config 调唯一 Reward generator，最后 card=null、terminal=not-applicable 并 aggregate validate。Factory 不做 access/Start/Retry/Restart policy、runId/seed selection、4096 search、Account mutation或 persistence。
- Runtime/Save boundary：Runtime≠DTO；mapper 显式接收 revision并逐字段、no-alias 映射完整 Account/Attempt，ID 原样保留，不 trim/sort/normalize/case-fold。Reconstruction 只接收 ordinary strictly validated direct v3 或 migration-produced trusted result，显式调用 domain/value/aggregate constructors；不查 current catalog，不调用 Board/Reward generation 或 RNG。历史 unknown level、不同 Board/config、Rewards=[]、nullable provenance 均可按自身合法事实恢复。
- Legacy trust correction：`legacy-excluded` 信任唯一来自严格 v1/v2→v3 纯 migration 的进程内 provenance，不来自 committed/head/backup/slot/revision 或 caller boolean，且不持久化 trust flag。任何 direct v3（包括 committed head/head-backup）含 legacy-excluded 都必须 ordinary strict reject。Runtime 可表示 trusted migrated legacy terminal，但 Runtime→v3 mapper必须返回 structured `not-writable: legacy-excluded-attempt`；不存在 trusted-legacy mapper或 legacy Runtime→v3 roundtrip。
- Dormant reader：Stage2 继续只负责选择 committed payload；reader只解释/验证该 payload。no-save→fresh；v1/v2→strict validation→pure migration→trusted reconstruction；v3→ordinary strict validation→reconstruction。Reader不选择A/B、不写盘/回写migration、不增revision、不操作lease/head/slot、不调RNG/generation。
- Production isolation/first-writable gate：S4-08.2/3 merge后 production仍 Stage3/v2，production dispatcher/coordinator/mutations/main不得import dormant Runtime/reader，`CURRENT_SAVE_VERSION=2`、无v3 guarded commit/writer。S4-08.3/4 中 legacy terminal 只能先通过 dismiss清Attempt或Retry/合法replacement产生非legacy candidate再写v3；不得 legacy→settled、retro-settle或保留legacy写v3。S4-08.4 activation还必须证明direct/committed/backup v3 legacy拒绝、migration legacy可恢复、mapper拒绝legacy、无public trust boolean/持久化trust flag及无其他可达legacy写入。
- Test/mutation contract：覆盖 fresh与migration defaults隔离、factory完整性/同seed Board+Reward、全部 durable mapping/no-alias/exact IDs、catalog-independent reconstruction、direct v3 strictness、legacy migration-only trust、mapper non-writable、reader read-only、Stage3/v2 production isolation。Mutation必须杀死字段遗漏/alias/ID trim、fresh/migration混用、补Reward/catalog lookup/reconstruction RNG、factory隐藏ID/seed或分裂seed、reader写盘/提前切production/version3，以及 committed legacy escalation、allowLegacy boolean、legacy mapper写入、persisted trust flag、retro settlement或head绕过validation。
- Implementation decomposition：一个受控 PR，因 dormant Account/Attempt/GameState/factory/mapper/reconstruction/reader 强耦合；整个 PR 必须保持 dormant，production behavior 0 change。历史入口 S4-08.2 Implementation 已由下方 implementation PASS/CLOSED 取代；当前唯一入口以上方“唯一下一行动”为准。

### Stage 4 / S4-08.2 — Runtime Aggregate, Fresh Bootstrap, Complete Attempt Factory & Save v3 Mapping/Reconstruction Foundation Implementation — PASS / CLOSED

- 人工验收与实现稳定点：`91e2ed0778cccd8c2244d24ebb0d20b3a51b5d5b`；PR #48 已合并，main baseline `021baa82cd9233a1cc21048c5fcd8da7d44441b1`。S4-08.2 仅建立 dormant foundation，不切换 production authority。
- Dormant Runtime：完整 Account 包含 inventory、coins、completedLevelIds、oneTimeClaimIds、benbenByLevel；`Stage4GameState = { account, currentAttempt: AttemptState | null }`，account-only 合法。Attempt 唯一拥有 runId、levelId、provenance、run、runItems、rewards、temporary card、terminalDisposition；aggregate validation 约束所有权与组合一致性。S4-08.4 必须将 dormant Account 收敛为唯一 production Account authority，不得保留双真值。
- Fresh/migration/factory：fresh no-save Account inventory 为 `1/2/1/1`、coins 0、其余事实空，Attempt 为 null；旧 v1/v2 migration 保留旧 inventory，不注入 fresh bonus。Complete Attempt Factory 使用已采纳的 seed 构造同一 Board/Reward Attempt，不在 restore 时重新生成。
- Runtime/Save：显式 Runtime↔Save v3 映射与验证重建，不共享可变引用；`legacy-excluded` 仅由可信旧版本迁移获得，ordinary direct v3 不可信，legacy Attempt 不可写。Dormant reader 保持只读；production 仍使用 Stage 3 Runtime / Save v2，`CURRENT_SAVE_VERSION=2`，v3 writer disabled，Stage 2 persistence authority chain 未改变。
- 门禁证据：Unit `883/883`、Integration `110/110`、Playwright `1/1`，Architecture/TypeScript/Build/完整 quality PASS；A–AC 共 29 项 mutation sanity 均杀死，临时 mutation 未提交。Independent Reviewer PASS；branch Linux `35512885462`、PR required `35512989615`、main Linux `35513096076` 均 Success。
- 剩余边界：S4-08.3 尚须设计并验证完整 dormant gameplay/economy/lifecycle mutation orchestration；S4-08.4 才允许原子切换 production Runtime/reader/entrypoints/writer/version，S4-09 为 compatibility gate。S4-08.3 当前仅获 Design Review 入口，未批准 implementation。

### Stage 4 / S4-08C — Benben Claim + Temporary Item Resource Compatibility — PASS / CLOSED

- 人工验收结论：`PASS — S4-08C CLAIM/ITEM COMPATIBILITY IMPLEMENTED`。Implementation commit `b640ebc1e6fd6b271775babbfbe8160afd1ba9b2`；PR #42；merged main baseline `dc0042678cc32b3d0d81c1f73bf7f5d06598d40b`。
- Claim authority：仅冻结资格满足的 same-level active Attempt 可成功；caller 不能指定 card item。成功纯结果原子表达 matching Benben `available -> used` 与 card `null -> { item: deriveBenbenCard(exact levelId/runId), consumed:false }`，不改 inventory/runItems/Board/Run/Reward/terminal，也不写 persistence。同一 Attempt 重算得到同一卡，无 `Math.random`、第二 RNG、caller seed/item 或复制权重。
- Temporary-first authority：matching unconsumed temporary card -> Account permanent inventory -> unavailable。temporary success 仅返回新 `consumed=true` card、inventory 不减；permanent success 仅扣对应 inventory 1、card 不变；mismatch/consumed 不供 temporary resource，禁止双扣。通用 helper 只负责 availability/source 与 successful-use consumption，不拥有 phase、target、encounter、first-step、usage cap、Board effect、Victory 或 terminal；顺序固定为 gameplay legality/success -> resource consumption。
- Item compatibility：Detection 保持 cap 2、target/seed/Board 语义，no-target 不消费、不增 usage、不推进 seed；Airplane 保持 cap 1、clipped 3x3/Victory，合法 no-effect 仍消费并增 usage；Revive 保持 pending-only/optional/cap 1，decline/拒绝不消费；Lucky 仍 automatic 且无新 usage counter。temporary resource 只替代来源，不提供第二套 quota。
- Lucky/Revive correction：pending first-step canonical fact 是 `encounter.occurredOnFirstStep`，不是已为 true 的 `run.hasTakenStep`。Lucky resource existence 不等于 applicability；later-step Mine 即使有 temporary/permanent Lucky 也不触发、不消费、不阻止 Revive。first-step Mine 顺序为 temporary Lucky -> Account Lucky -> optional Revive -> Failure；automatic seam 在 pending 成为最终可发布结果前完成 applicable Lucky survival。first Safe 后 temporary Lucky 可保持 unconsumed，但以后不得触发或阻止 Revive。
- Survival/card lifecycle：successful temporary Lucky/Revive 后 Attempt 继续，card 保持对象且 `consumed=true`；只有 Attempt 结束才清除。Claim 与 Item action、resource inspection 与 gameplay legality 保持分离。
- Runtime/Save/persistence boundary：S4-08C 仅实现 pure/domain candidates。Save v3 schema、migration、Reward、S4-07R terminal、Stage 2 coordinator、revision/lease、production Runtime root 与 writer 均未修改；`CURRENT_SAVE_VERSION=2`、v3 writer `DISABLED`。完整 aggregate ownership、Runtime↔Save v3、trusted legacy load、Start/Restart/Retry/abandon、terminal expiry、Claim/Item guarded commit 与 production writer activation 仍属 S4-08。
- Quality evidence：focused final `41/41`、Unit `811/811`、Integration `101/101`、Total `912/912`；Architecture、TypeScript、Build、Playwright 全部 PASS。Independent Reviewer focused suite `228/228` 且结论 PASS。要求的 mutation classes 均被目标测试杀死，恢复后无 mutation/debug residue。
- CI/evidence：branch Linux Quality `35212061617`、PR required Quality `35212288217`、main Linux Quality `35212418736` 均 Success。Reverse Scan 无 schema/migration/version/writer/root/persistence/terminal/Reward 越界，无 shadow GameState/Account、temporary inventory、caller-selected card、第二 card/RNG、Manager/Bus/Provider/framework。
- Revised order：`S4-08A CLOSED -> S4-07R CLOSED -> S4-08B CLOSED -> S4-08C CLOSED -> S4-08 Design Review -> controlled implementation decomposition -> S4-09`。S4-08 是首次 production authority activation 的高风险边界，必须先完成 Design Review；不得把 pure candidate 描述为 committed authority，或直接授权 Implementation。

### Stage 4 / S4-08C — Benben Claim + Temporary Item Resource Compatibility Design Review — PASS / CLOSED

- 人工验收结论：`PASS — S4-08C CLAIM/ITEM COMPATIBILITY CONTRACT READY`。第一次 Design Review 中把 Lucky resource existence 与 gameplay applicability 混同的表述，已在同一 Design 阶段内完成技术纠正；最终 authority 以本节修正合同为准。这不是 Product Contract change，而是恢复已冻结的“Lucky only applies to first actual step Mine”。Design closeout production/tests/config changes = 0。
- Claim eligibility：仅 current same-level Attempt、exact matching Account Benben `available`、card=null、hasTakenStep=false、真实 Run phase=active 时允许。missing/unavailable/used、wrong level、existing card、已 step、pending/failed/won 或 invalid authority 均明确拒绝；拒绝不消费 entitlement、不 derive/create card、不改 inventory/runItems/Board/Run，也不返回 publishable candidate。entitlement 保持 available，可留给未来 same-level Attempt。
- Atomic Claim：成功结果必须同时表达 matching Benben `available -> used` 与 Attempt card `null -> { item: deterministic S4-08A result, consumed:false }`；不得把 `used+null` 或 `available+card` 暴露为本次成功中间态。`used+null` 仍是合法 durable state，但不能补领。
- Card derivation/trust：Claim eligibility 先验证，真正成功时才基于 exact authoritative levelId/runId 调用现有 `deriveBenbenCard`；caller不得选择 item，不得使用 `Math.random`、第二 RNG、复制权重或 arbitrary config。同一 Attempt 重试必须得到同一卡。S4-08 最终负责证明 IDs 来自 committed currentAttempt。
- Resource model：matching unconsumed temporary card -> Account permanent inventory -> unavailable。允许一个极小 pure helper只负责 availability/source 与 successful-use consumption；temporary success 设 consumed=true且不扣 inventory，permanent success只扣对应 inventory且card不变，禁止双扣。helper不得决定 phase、target、encounter、first-step、usage cap、applicability或gameplay success；必须先确认 action属于 successful use，再原子消费资源。
- Item compatibility：Detection no-target不消费、不增usage、不推进seed，成功仍受总cap 2；Airplane合法no-effect仍成功消费且总cap 1；Revive仍pending-only/optional/cap 1，decline与拒绝不消费；Lucky仍automatic且无新usage counter。temporary资源只替代来源，不改变任何Stage 3 gameplay、Board/Run、target、Victory或usage规则；mismatch/consumed card不供资源，inventory可fallback，temporary不得提供额外quota。
- Correct Lucky applicability：pending创建后hasTakenStep已经为true；first-step canonical fact只能是 `encounter.occurredOnFirstStep`。Lucky applicable当且仅当当前为pending且该fact=true；此后才按 temporary Lucky -> Account Lucky 查资源。first Safe step 后 unconsumed temporary/permanent Lucky在later-step Mine不触发、不消费、也不阻止Revive。
- Correct Revive priority：仅 `occurredOnFirstStep=true` 且存在真正可用Lucky resource时，Lucky priority阻止Revive。later-step pending无论temporary/permanent Lucky是否存在，Revive都只按自身pending legality、usage cap与temporary Revive -> Account Revive资源判断。正常movement seam在first-step Lucky适用时应在pending发布前自动结算；Revive command仍防御非法/低层first-step pending调用。一个Attempt最多一张temporary card，测试不得构造temporary Lucky与temporary Revive并存。
- Atomic composition seam：successful Item future candidate必须一起表达gameplay effect、Board/Run、usage和选中资源消费。Airplane导致win时，未来S4-08必须按 effect/resource -> Reward -> terminal settlement -> card expiry -> aggregate validation -> Save/commit 组合，不能持久化terminal+card中间态。Lucky/Revive survival保持active并保留consumed=true card，直到Attempt结束。
- Save/Runtime boundary：S4-08C不修改Save v3 schema、migration、Reward、S4-07R terminal、`CURRENT_SAVE_VERSION`、writer或persistence path；不创建shadow GameState/Account/Attempt、temporary inventory、Manager/Provider/Bus/framework。S4-08B contract已足够表达最终Claim/use facts；若Implementation发现必须再改schema则BLOCKED。完整aggregate、terminal/new-attempt wiring、mapper与guarded persistence activation仍属S4-08。
- Test/mutation contract：除Claim/resource/四Item/usage/immutability/regression测试外，必须证明pending hasTakenStep=true但occurredOnFirstStep=true仍适用Lucky；first Safe后later Mine允许Revive且Lucky不耗；first-step temporary/permanent Lucky均优先Revive；无Lucky进入Revive；later-step Lucky不能救。必须杀死resource-existence-only Revive guard、pending hasTakenStep误判、later-step Lucky触发/扣减、first-step绕过Lucky以及auto flow先发布pending等mutations，恢复后不得提交。
- Preserved boundaries：S4-08A goldens、S4-07R、S4-08B Save contract、无temporary card时Stage 3行为、Reward、Stage 2 persistence与RNG isolation必须全部回归；version仍2、writer仍disabled。
- Revised order：`S4-08A CLOSED -> S4-07R CLOSED -> S4-08B CLOSED -> S4-08C Design CLOSED -> S4-08C Implementation -> S4-08 -> S4-09`。不得跳过Implementation gate或直接进入S4-08/S4-09。

### Stage 4 / S4-08B — Temporary Benben Card Attempt / Save v3 Contract & Persistence Foundation — PASS / CLOSED

- 人工验收结论：`PASS — S4-08B SAVE/ATTEMPT FOUNDATION IMPLEMENTED`。Implementation commit `c6c48bc08931437e053ed1341b87b24b6606c2a7`；PR #39；merged main baseline `bfbcba52b56b842ceecdea826fd2adf781e79f81`。S4-04 Save v3 继续 `PASS / CLOSED`；本次是 production v3 writer 首次启用前的正式 pre-production amendment，不是 S4-04 rollback、Save v4 或 production v3→v4 migration。
- Temporary-card authority：immutable Attempt-owned value 为 required nullable `null | { item, consumed }`；item 复用 Lucky/Detection/Airplane/Revive canonical authority。它不属于 Account/inventory、RunItems、Board 或 Benben progression，不保存 levelId/runId、seed/roll、claim/timestamp、UI 或 RNG state。
- Current Save v3 contract：`AttemptSaveV3.temporaryBenbenCard` 必须存在；缺失字段 invalid，无 missing→null fallback。非空 card 只允许 item 与 boolean consumed；validated value immutable/no-alias。Save v3 Benben canonical state 为 unavailable streak `0|1|2`、available/used streak `0`；load 不 clamp、repair、reset、roll 或 unlock。
- Aggregate/lifecycle invariants：card 存在必须由 exact same-level Account Benben `used` 授权；available、unavailable、missing 或 other-level used 均不能授权。反向不成立，`used + null` 合法。active/waiting 与 pending 可持 card；won、failed、legacy-excluded 必须 card=null。`hasTakenStep=true + unconsumed temporary Lucky` 是合法 durable state。
- Consumed separation：consumed=true 保留到 Attempt lifecycle 结束，用于区分“从未有卡”和“已消费”；不得自动置 null。card consumed 与 RunItems usage counters 是独立 authority facts，不能互相推断。
- Migration/restore：v1→v2→v3 与 v2→v3 明确生成 card=null；不 retro-roll/grant/draw、推断 consumed、调用 RNG 或写 storage。Refresh 只恢复 committed item+consumed，不 redraw/reroll/rederive；legacy-excluded 保持可信 migration-only boundary 且 card=null。
- Production boundary 未改变：`CURRENT_SAVE_VERSION=2`，production v3 writer `DISABLED`，production Runtime root 仍是 Stage 3 authority；无 Account/currentAttempt activation、Claim command、temporary-first Item resource、terminal/new-attempt wiring、新 persistence path、shadow GameState、Manager/framework 或第二 RNG。
- Quality evidence：Targeted `117/117`、extended compatibility `359/359`、Unit `773/773`、Integration `98/98`、Total `871/871` PASS；Architecture、TypeScript、Build、Playwright PASS。11 项 mutation sanity（missing fallback、unknown item、streak 3、wrong-level authorization、terminal card、migration grant、load RNG、aliasing、consumed reset、after-step Lucky 等）全部被杀死、恢复且未提交。
- Review/CI：Independent Reviewer PASS；branch Linux Quality `35204622298`、PR Linux Quality `35205015584`、main Linux Quality `35205168535` 均 Success。
- Remaining production gaps：Benben Claim；atomic available→used + deterministic card；matching temporary-card-first Item resource；四 Item compatibility；production Start/Restart/Retry card=null；terminal expiry wiring；full `GameState { account, currentAttempt }` activation；Runtime↔Save v3 mapper/reconstructor activation；production v3 writer switch。以上均未完成。
- S4-08C frozen product inputs：Claim 仅限 same-level available、matching current Attempt、card=null、hasTakenStep=false 且非 pending/failed/won；Claim 手动且 entitlement 可延后到未来 same-level Attempt。成功必须 atomic available→used + deterministic `{ item, consumed:false }`。matching unconsumed temporary card 优先于 Account inventory；usage caps 不变；mismatch/consumed 回退 inventory；inventory=0 但 matching temporary 可使用。Claim 与 Item action 分离；S4-08C 仍不得启用 writer/version/root。
- Revised order：`S4-08A CLOSED -> S4-07R CLOSED -> S4-08B CLOSED -> S4-08C Design/Implementation -> S4-08 -> S4-09`。不得重新执行已关闭任务、跳过 Design Review 或合并为巨型 PR。

### Stage 4 / S4-08B — Temporary Benben Card Attempt / Save v3 Contract & Persistence Foundation Design Review — PASS / CLOSED

- 人工验收结论：`PASS — S4-08B SAVE/ATTEMPT CONTRACT READY`。这是 production v3 writer 首次启用前的受控 Save v3 contract amendment design freeze；S4-04 继续保持历史 `PASS / CLOSED`，本次不是 S4-04 rollback、Save v4 或 production v3 migration。Design closeout production/tests/config changes = 0；起始 baseline `23746375cee428a7a39e9a2d83da5ffdb03d35f9`。
- Existing Runtime reality：production `GameState` 仍是 Stage 3 authority，production new-attempt path 仍为 v2；v3 DTO/strict validator/pure migration 已存在，但完整 future `GameState { account, currentAttempt }` aggregate、Runtime↔v3 mapper/reconstructor 与 production writer 尚未 activation。S4-08B Implementation 不得创建第二套完整 shadow Runtime。
- Ownership/value：future `GameState.currentAttempt.temporaryBenbenCard` 唯一拥有 Attempt 临时卡，值为 required nullable `null | { item, consumed }`；`item` 复用 Lucky/Detection/Airplane/Revive canonical four-item authority，`consumed` 为 boolean。它不属于 Account、inventory、RunItemState、Board/Cell、Benben per-level progression 或 persistence coordinator；不得建立 temporary inventory、Manager 或 Save-backed runtime authority。
- Strict data contract：非空卡只允许 `item`、`consumed`；不得重复 Attempt 已拥有的 levelId/runId，也不保存 source/claim/reward ID、seed/roll/RNG state、timestamp、expiry 或 UI/animation facts。字段缺失、未知字段、invalid item、nonboolean consumed 均拒绝，不能把 missing 静默解释为 `null`；validated value 必须复制/immutable，不能保留 caller mutable alias。
- Save v3 amendment：`AttemptSaveV3` 必须新增 required nullable temporary-card 字段。因 `CURRENT_SAVE_VERSION=2` 且 production v3 writer 从未启用，直接修订 pre-production v3 contract，不创建 Save v4，也不为旧 v3 fixtures 建 optional/fallback compatibility；旧形状缺字段必须 invalid。production writer 在 S4-08 前继续 `DISABLED`。
- Canonical Benben persistence：`unavailable.failureStreak` 仅允许 `0|1|2`；`available`/`used` 仅允许 `0`。negative、fractional、unsafe integer、unavailable `>=3`、available/used `>0` 均 invalid；不得 clamp、repair、reset、unlock、roll 或 load-time eligibility。S4-07R Runtime terminal boundary 已拒绝 unavailable `>=3`；S4-08B 优先在 Save-v3-specific validation 收紧，不为此扩大通用 Benben value constructor。
- Aggregate invariant：非空 card 要求 `currentAttempt` 存在，并且 Account `benbenByLevel` 中 exact-equal current levelId 的 record 为 `used`；available、unavailable、missing record 或仅 other-level used 均不能授权。Stable ID 不 trim/normalize/case-fold。反向不成立：`used + card null` 合法，不得由 used 自动生成卡。
- Lifecycle legality：active/waiting 与 pending-mine-encounter 可持 null 或合法 card；Claim legality 不得错误编码为 persistence legality。`hasTakenStep=true + temporary Lucky + consumed=false` 合法。won、failed 与 legacy-excluded terminal Attempt 必须 card=`null`；terminal card 一律 invalid。card expiry 未来由 Attempt/GameState candidate composition 在 aggregate validation/guarded commit 前清除，不修改 S4-07R terminal Account-economics primitive。
- Consumed semantics：`null` 表示本 Attempt 没有卡；`consumed=false` 表示已领取未成功消费；`consumed=true` 是本 Attempt 已成功消费且不可再用的 durable fact。消费后不得立即用 null 抹去“曾持有且已消费”；仅在 Attempt 结束/被替换/abandon 时清除。consumed 不从 runItems 推断；未来成功临时卡使用对 consumed 与相应 usage counter 的原子更新属于 S4-08C。
- New-attempt/abandon：未来 normal Start、Restart、Retry、new-level Attempt 都必须 explicit card=`null`，不得复制旧卡或因 Account status=used 重新生成。abandon 以 `currentAttempt -> null` 自然清除卡，同时 Account used 保持且不 refund/restore/convert。当前 production v2 Start/Restart/Retry 不在 S4-08B 修改；真实 production evidence 延后 S4-08/S4-09。
- Migration/restore：v1→v2→amended-v3 与 v2→amended-v3 必须 explicit card=`null`；不得 derive eligibility/card、调用 RNG、推断历史 claim/consumed、retro-grant 或 retro-roll。legacy-excluded semantics 与 trusted migration-only permission 保持，且 card=null；普通 external v3 不得伪造 trusted legacy authority。Load/parse/validation/migration/reconstruction 不调用 Benben/Mine/Detection/Reward RNG；Refresh 只恢复 committed item+consumed，不 redraw/reroll/rederive。
- Atomic-claim readiness：amended v3 必须接受同一未来 candidate 中 `same-level Benben available + card null -> used + { item, consumed:false }` 的最终状态，并拒绝 `available + card exists` partial candidate。Claim、available→used gameplay mutation与 temporary-first Item priority 均不在 S4-08B Implementation。
- Mapper boundary：S4-08B 只允许小型 immutable card value、DTO structural parsing/copying、migration default null、aggregate Save validation，以及在真实 mapper foundation 已存在时做最小兼容更新。完整 Runtime→DTO→Runtime bridge 与 production aggregate activation 属 S4-08；禁止为卡提前实现完整 future GameState/Account/currentAttempt authority。
- Test/reverse-scan contract：Implementation 必须覆盖 required-nullable/四 item/consumed/strict fields、canonical streak、same-level used、terminal与active/pending、Lucky after-step、migration null/no retro RNG、round-trip/no-alias、S4-08A goldens/S4-07R/Reward/Stage 3 regressions，并以 mutation sanity 证明 missing fallback、unknown item、streak 3、wrong-level authorization、terminal card、migration grant、load RNG、aliasing、consumed reset 与错误拒绝 after-step Lucky 均会失败。`CURRENT_SAVE_VERSION` 必须保持 2，writer保持 disabled。
- Recovery：新 AI 仅从正式仓库必须恢复 S4-08A/S4-07R/S4-08B Design 均 CLOSED；v3仍 pre-production；temporary card 属 Attempt、只含 item+consumed、字段 required nullable；same-level used 才授权但 used+null 合法；active/pending可持卡，won/failed/legacy不可；unavailable streak 仅0..2；migration null且load不重抽；无 Save v4、无 shadow Runtime；唯一入口是上方 S4-08B Implementation。
- Revised order：`S4-08A CLOSED -> S4-07R CLOSED -> S4-08B Design CLOSED -> S4-08B Implementation -> S4-08C -> S4-08 -> S4-09`。不得跳过或合并为巨型 PR。

### Stage 4 / S4-07R — Probabilistic Terminal Compatibility Revision — PASS / CLOSED

- 人工验收结论：`PASS — S4-07R PROBABILISTIC TERMINAL REVISION IMPLEMENTED`。Implementation commit `c8db8030cac61996c95c2d76c58e585bdbea1626`；PR #36；merged main baseline `048653d279f139cbe1ad2c0c061bcfefd1ecc7da`。历史 S4-07 继续 PASS/CLOSED，但其 caller-configurable `failureThreshold -> deterministic unlock` branch 已由本节正式 supersede。
- 当前 authoritative failed settlement：无本关记录或 `unavailable/0` 的 settled Failure 得到 `unavailable/1`；`unavailable/1 -> unavailable/2`；`unavailable/2` 的下一次 settled Failure 必须消费可信 S4-08A eligibility，success 为 `available/0`，failure 为 `unavailable/0`。failed roll 后下一组三败从 0 重新开始；`available/0`、`used/0` 遇 Failure 保持不变。terminal Runtime boundary 对 `unavailable failureStreak >= 3` 必须 reject，不得 repair、clamp、auto-roll 或 auto-unlock。
- Superseded API 已删除：terminal public input 不再有 `failureThreshold`；`missing-config`、`invalid-threshold`、arbitrary threshold crossing、threshold=1 unlock 与 caller threshold override 均不再是现行合同。唯一周期 authority 是 `BENBEN_ASSISTANCE_CONFIGURATION.failuresPerRoll=3`；terminal 不得 hardcode 第二个 3、建立 fallback 或 per-level override。
- Eligibility boundary：terminal 不生成 RNG、不调用 `deriveBenbenEligibility` 或 `Math.random()`、不持有 RNG state，只消费 S4-08A deterministic `BenbenEligibilityDerivationResult`。streak 0/1、available、used、won supplied eligibility 必须 reject；streak 2 missing result 必须 `eligibility-required`；malformed/rejected result 必须 reject。already-settled 与 legacy-excluded 继续优先 not-applicable，不重新开放结算或第二次随机机会。
- Two-pass production seam：未来 S4-08 先对 terminal 无 eligibility 纯调用；仅收到 `eligibility-required` 后，使用 committed Attempt 的 exact levelId/runId 调用 `deriveBenbenEligibility`，再以结果二次纯调用 settlement。第一次 probe 无 mutation、persistence、publishable candidate 或 RNG；production orchestration 尚未接线。
- Preserved S4-07 semantics：仅最终 settled Failure 计数；won completion exact append-once；completion 将本关 unavailable 0/1/2 归零并保持 available/used；无记录 won 保持 absent；Restart/abandon/Lucky/Revive survival 不计 Failure；settled/legacy idempotency、exact Stable IDs、immutable/no-aliasing 与 Reward-before-terminal 顺序不变。
- S4-08A compatibility：eligibility/card domains、seed encoding、FNV-1a、Mulberry32、rejection sampling、bucket mapping 与 golden vectors 均未修改，继续 bit-for-bit authoritative。S4-07R 未增加第二套 config/RNG authority。
- Save boundary：Save v3、migration、mapper、version 与 writer 均未修改；`CURRENT_SAVE_VERSION=2`，production v3 writer 继续 `DISABLED`。现有 persistence-facing Save v3 Benben validator 尚未把 unavailable streak 收紧为 `0..2`，Attempt DTO 也尚不能表达 temporary card；这是 S4-08B 的显式 pre-production contract amendment，不在本 closeout 修复。
- S4-08B carry-forward：Attempt temporary card 为 `null | { item: lucky|detection|airplane|revive, consumed }` 的 Attempt-owned fact，不进入 Account inventory。v1/v2 migration 必须 card=`null`，不得 retro-roll/grant/consume；Refresh exact restore；won/failed/Restart/Retry replacement/abandon/start another level 时清除。Claim 与 temporary-first Item resource integration 分属后续 S4-08C，不得在 S4-08B Design Review 提前实现。
- Quality evidence：Architecture、TypeScript、Build、Playwright PASS；Unit `743/743`、Integration `98/98`、Total `841/841` PASS。八项 mutation sanity（无条件 unlock、failed-roll 不归零、提前 boundary、missing fallback、available reroll、terminal RNG、terminal hardcode 3、streak 3 继续 settle）均被测试杀死，恢复后全绿且 mutation 未提交。
- Review/CI：Independent Reviewer PASS；branch Linux Quality `35085039123`、PR Linux Quality `35085549235`、main Linux Quality `35085676924` 均 Success。Reverse Scan PASS：无 Save DTO/migration/version change、writer enablement、temporary card、claim、Item priority、per-level config、second RNG、ConfigManager、generic framework 或新 persistence path。
- Revised order：`S4-08A CLOSED -> S4-07R CLOSED -> S4-08B Design/Implementation -> S4-08C -> S4-08 -> S4-09`。不得重新执行 S4-07/S4-07R，也不得跳过首次 production v3 write 前的 Save v3 amendment。

### Stage 4 / S4-07R — Probabilistic Terminal Compatibility Revision Design Review — PASS / CLOSED

- 人工验收结论：`PASS — S4-07R REVISION CONTRACT READY`。这是 controlled revision 的 Design Closeout；历史 S4-07 Design/Implementation 继续 PASS/CLOSED，但其 `threshold crossing -> deterministic available` failed behavior 已被正式 supersede。本设计现已由上方 S4-07R Implementation closeout 实现并关闭。
- Revised failure contract：`unavailable/0 + settled Failure -> unavailable/1`；`unavailable/1 -> unavailable/2`；`unavailable/2` 的下一次 settled Failure 必须消费 eligibility result，success 为 `available/0`，failure 为 `unavailable/0`。`available/0` 与 `used/0` 遇 Failure 保持不变；terminal Runtime boundary 对 unavailable streak `>2` 必须 reject，不得 repair。
- Config authority：terminal 直接读取唯一 production `BENBEN_ASSISTANCE_CONFIGURATION.failuresPerRoll=3`；不得接 caller threshold/config override、不得在 terminal 再 hardcode `3`。旧 `failureThreshold`、`missing-config`、`invalid-threshold` 属 superseded API，具体删除/替换留给 Implementation。
- Eligibility legality：terminal 不生成 RNG、不接 runId 自行 derivation、不调用 `Math.random()` 或建立第二 RNG，只消费 S4-08A deterministic derived result。streak 0/1、available、used、won 若 supplied eligibility 必须 reject；streak 2 缺 result 必须 `eligibility-required`；合法 result 才可消费。already-settled/legacy gate 继续优先 not-applicable，不产生第二次随机机会。
- Trust/composition：TypeScript value 不证明完整 authority；S4-07R 只负责 state-machine legality。未来 S4-08 负责 `committed currentAttempt -> exact authoritative levelId/runId -> deriveBenbenEligibility -> settleTerminalOutcome`。推荐先无 eligibility 调用 settlement；仅收到 `eligibility-required` 后 derive 并二次纯调用，不新增 inspection/token/capability framework；第一次调用无 mutation、candidate 或 persistence side effect。
- Preserved S4-07 contract：只有最终 settled Failure 计数；won completion exact append-once；completion 将 unavailable 0/1/2 归零且保持 available/used；Restart/abandon 与 Lucky/Revive survival 不计数；settled/legacy idempotency、exact Stable IDs、immutability/no-aliasing 与 Reward-before-terminal 顺序保持。Won 不执行 eligibility RNG。
- Reward/card boundary：顺序保持 `Run transition -> Reward compatibility -> terminal requirement probe -> required-only eligibility derivation -> terminal settlement -> complete candidate -> guarded persistence`。S4-07R 不负责 card draw、temporary card、claim、available->used、consumed state、Item priority 或 Save temporary-card fact；eligibility success 只产生 Account-level `available`。
- Save v3 deferred：本 Task 不修改 Save v3。S4-08B 必须处理 unavailable streak canonical `0..2`、available/used streak `0`、Attempt temporary card、v1/v2 migration card=`null`、no retro-roll/grant、legacy no retro-roll、strict validation/no-aliasing/exact restore；production `CURRENT_SAVE_VERSION=2` 且 v3 writer 保持 disabled。
- Test/change-control：保留 won/completion、ID/order、available/used、no-record、settled/legacy、phase/authority、immutability、Reward-before-terminal、movement/Airplane、Lucky/Revive 与 Retry/legacy tests；arbitrary threshold、threshold=1/change/MAX auto-unlock、missing/invalid threshold 与 threshold=2 integration 必须逐项由新产品规则测试替换，不得只删。Implementation 必须覆盖两次三败周期、success/failure reset、required/unexpected eligibility、真实 S4-08A composition、won no RNG、unavailable >2 rejection、完整 regressions 与七项 mutation sanity。
- 当时冻结的修订顺序为 `S4-08A CLOSED -> S4-07R Implementation -> S4-08B -> S4-08C -> S4-08 -> S4-09`；S4-07R Implementation 现已完成，当前入口以上方唯一下一行动为准。

### Stage 4 / S4-08A — Global Benben Configuration & Deterministic RNG Foundation — PASS / CLOSED

- 人工验收结论：`PASS — S4-08A BENBEN CONFIG & RNG FOUNDATION IMPLEMENTED`。Implementation / stable baseline `b715941869e6c1cbf206594f3a6eda698ebf0790`；PR #33。
- 唯一 global configuration authority 已实现为 immutable validated facts：`failuresPerRoll=3`、eligibility `3/10`、Lucky/Detection/Airplane/Revive weights=`3/3/1/3`、total weight `10`。无 per-level override、caller override、UI/Save duplicate 或 ConfigManager。
- Deterministic domains 与稳定输入：`benben-eligibility-v1`、`benben-card-v1`；输入为 exact `levelId` + exact current `runId`，不得 trim/normalize，按 UTF-8 与 byte-length-prefixed fields 编码，经 FNV-1a uint32 派生 seed，再使用独立 Mulberry32 与 rejection-sampling `nextInt`。不消费或修改 Mine、Detection、Reward RNG。
- 固定映射：eligibility roll `0..2` 成功、`3..9` 失败；card roll `0..2` Lucky、`3..5` Detection、`6` Airplane、`7..9` Revive。相同 stable inputs 必须 replay 相同结果；changed run/domain 必须隔离。
- Compatibility contract：domains、stable-ID composition/encoding、FNV-1a、Mulberry32、rejection sampling、bucket mapping 与 weights 均为兼容敏感合同。未来修改必须显式 change control、兼容影响与回归计划；golden failure 不得通过直接更新 expected 掩盖。
- 无新增持久事实：configuration、derived seed、roll、selection 或 RNG state 均不进入 Save；S4-08A 不实现 probabilistic terminal transition、temporary card Runtime/Save、claim、temporary resource priority、Runtime activation 或 v3 writer。
- 质量证据：Targeted `240/240`、Unit `733/733`、Integration `98/98`、Total `831/831` PASS；Architecture、TypeScript、Build、Playwright PASS。七项 mutation sanity（扩大 eligibility bucket、扩大 Airplane bucket、domain 混用、移除 runId、trim stable ID、modulo 替代 rejection、使用 `Math.random()`）均使目标测试失败，恢复后全绿且 mutation 未提交。
- Review/CI：Independent Reviewer PASS；branch Linux Quality run `35075041080`、PR run `35075292921`、main run `35075458657` 均 Success。Reverse Scan PASS：无第二套 config truth、RNG framework、Save schema/persistence path、terminal/card gameplay 或 writer activation。
- 修订依赖顺序：`S4-08A CLOSED -> S4-07R Design Review -> S4-08B -> S4-08C -> S4-08 -> S4-09`。在 S4-07R 中，历史 S4-07 仍保持 PASS/CLOSED，但旧 deterministic threshold branch 已被概率合同取代；只有 `streak=2 + real settled Failure` 需要消费可信 eligibility result，success 为 `available + 0`、failure 为 `unavailable + 0`，`available`/`used` 不 roll；completion、legacy exclusion、idempotency 与 Reward-before-terminal 顺序保持。S4-07R 不实现 temporary card/Save，production `CURRENT_SAVE_VERSION=2` 且 v3 writer 继续 disabled。

### Stage 4 / S4-BEN-01 — Benben Product Contract Change — PASS / CLOSED

- 现行全局规则：每个 exact level 每 3 次最终 settled Failure 触发一次 deterministic eligibility roll，整数成功率 `3/10`。仅 `unavailable` 累计；roll success 为 `available + 0`，failure 为 `unavailable + 0`；`available`/`used` 不再累计或 roll，`used` 永久。
- 只有最终 settled Failure 计数。pending、Lucky/Revive survival、Restart、abandon、technical persistence failure 不计。Completion 清除未完成 streak，但不撤销 `available`/`used`；Restart/abandon 不 increment/reset。
- Eligibility 与 claim 分离：success 只产生 Account per-level `available`，不给失败终局 Attempt 发卡。claim 仅允许未来同 level Attempt 在 `hasTakenStep=false` 且非 pending/failed/won；错过首次实际移动则本 Attempt 不可领取，entitlement 留给未来 Attempt。
- Claim 必须同一 candidate/guarded commit 原子完成 Account `available -> used` 与 Attempt exactly one temporary card。失败保留 `available + no card`；同一 logical claim 重试必须得到同一卡。
- temporary card 为 Attempt-owned `null | { item: lucky|detection|airplane|revive, consumed }`，不是 Account inventory。权重 Lucky/Detection/Airplane/Revive=`3/3/1/3`。Refresh exact restore；won/failed/Restart/Retry replacement/abandon/start another level 均清除，不退款、不换 Coins、不进 inventory、不恢复 entitlement。
- 匹配且未消费的 temporary card 优先于永久 inventory；原 Item phase/target/success/usage 合同不变。first-step Mine 为 temporary Lucky -> Account Lucky -> optional Revive；Revive 内 temporary -> Account。first-step Safe 不消费 temporary Lucky，但以后不能再满足 Lucky trigger，Attempt 结束失效。
- Benben eligibility/card-selection 是彼此及与 Mine/Detection/Reward 隔离的 deterministic domains；禁止 `Math.random()`、共享 RNG 与 generic framework。至少绑定 exact levelId/current runId/domain-version；commit failure、stale revision、lease loss 后同一 logical event 重试结果不变；算法/domain labels 后续以 golden vectors 冻结。
- Account 仅持久化既有 `benbenByLevel`；Attempt 需持久化 card item/consumed。threshold/probability/weights/RNG history/state/roll-result copy/ledger 不入 Save。现有 Save v3 Attempt shape 不足，必须在 writer activation 前受控修订；v1/v2 migration card=`null`，不 retro-roll/grant。v3 尚未 production-written，因此不创建 v4。
- S4-04/S4-07 历史 PASS/CLOSED 保留；旧 `threshold reached -> deterministic available` 与固定 temporary mine reveal 已被本 change-control supersede。后续 S4-07R 只消费 trusted eligibility result，terminal helper 不生成 RNG。
- Production boundary 不变：`CURRENT_SAVE_VERSION=2`、v3 writer `DISABLED`、production Runtime root 未切换、Stage 2 guarded persistence chain 不变；本 Task production/tests/config changes=0。
- 唯一 global config authority 后续固定 `failuresPerRoll=3`、eligibility `3/10`、weights `3/3/1/3`；禁止 UI/Save/caller/per-level override、fallback duplicate 与 ConfigManager。
- Revised order：`S4-BEN-01 CLOSED -> S4-08A CLOSED -> S4-07R probabilistic terminal revision -> S4-08B Attempt card/Save v3 amendment -> S4-08C claim/resource compatibility -> S4-08 atomic activation -> S4-09 integration gate`。不得合并巨型 PR或跳过 writer 前置。
- Historical Recovery superseded：本段当时的“唯一 S4-07R Implementation”已由 S4-07R closeout 完成；当前 Recovery 必须恢复 S4-08A/S4-07R CLOSED、writer disabled、temporary card 未实现及唯一 S4-08B Design Review，不得重启 S4-07R。

### Stage 4 / S4-07 — Terminal Compatibility — PASS / CLOSED

- 人工验收结论：`PASS — S4-07 TERMINAL COMPATIBILITY IMPLEMENTED, THRESHOLD AUTHORITY STILL PENDING`。Implementation commit `4bcb2808fce3f5ff68fc83d4740ff1cfd25b93b9`；PR #30；merged/final implementation baseline `bcf9e159a7d1233dcd065c30a6c7cdf29d84bc7a`。
- 已实现范围仅为 pure terminal compatibility：won/failed settlement、`completedLevelIds` 更新、Benben failure streak/entitlement transition、positive-safe-integer threshold validation/consumption、settled idempotency、`legacy-excluded` protection，以及 Reward-before-terminal composition evidence。没有 production persistence wiring、expanded production Account/future GameState authority、Save v3 writer、authoritative threshold source 或 Benben use gameplay。
- Won：`not-applicable + won -> settled`；completion exact-ID append once，Replay 不重复；本关 `unavailable` streak reset 为 0，`available`/`used` 保持，无 Benben record 仍 absent；不产生独立 completion payout。
- Failed：只有最终 settled Failure 计数；仅 `unavailable` 累积，达到 threshold 转为 canonical `available + 0`，`available`/`used` 不继续累计。Restart/abandon 不 increment/reset；pending、Lucky/Revive survival 不计 Failure。
- Legacy/idempotency：already settled 不得再次 settlement；`legacy-excluded` 不追溯 completion/streak/Reward。Legacy failed 可 Retry 但不补 streak；legacy won 不推断 completion。
- 顺序合同：`Run transition -> Reward compatibility -> terminal settlement -> complete candidate`。S4-07 helper 不读取 Reward payload，不拥有 Account/GameState/persistence authority。
- 真实证据：targeted terminal tests 44/44；Unit 690/690；Integration 98/98；Total 788/788；Architecture、TypeScript、Build、Playwright 均 PASS。六项关键 mutation 均使目标测试失败，恢复后通过且未提交。Independent Reviewer PASS；branch Linux `34823108754` Success；main Linux `34823643451` Success。
- Production boundary 保持：`CURRENT_SAVE_VERSION = 2`；production v3 writer `DISABLED`；production GameState root 未切换；production Account 未扩展 Stage 4 facts；terminal compatibility 未接 production persistence wrappers。
- Threshold blocker：S4-07 只验证和消费调用方提供的 threshold。仓库仍无 frozen numeric threshold、authoritative global threshold config 或 authoritative per-level threshold config；禁止 magic number、UI authority、Save v3 threshold field 或 load-time entitlement recomputation。
- 依赖顺序：`S4-07 CLOSED -> S4-08A Validated Terminal-Settlement Configuration Authority -> S4-08 Atomic Runtime / Save v3 Activation -> S4-09 Compatibility Integration Gate`。S4-08 不得跳过 S4-08A。
- Recovery：新 AI 仅读正式仓库必须恢复 S4-06 CLOSED、S4-07 Design/Implementation CLOSED、上述 terminal/reward/failure/legacy 合同、production wiring 尚未完成、version 2/v3 writer disabled、threshold authority 缺失、S4-08A 是 activation blocker，以及唯一入口为 S4-08A Design Review。

> **Superseded by S4-BEN-01、S4-08A 与 S4-07R closeout：** 上述 threshold blocker、deterministic unlock、旧依赖顺序与旧 Recovery 入口仅是 S4-07 closeout 的历史事实。S4-07 仍 PASS/CLOSED，S4-08A 与 S4-07R 已 PASS/CLOSED；当前唯一入口以上方 S4-08B Design Review 为准。

### Stage 4 / S4-07 — Terminal Compatibility Design Review — PASS / CLOSED

- 人工验收结论：`PASS — TERMINAL COMPATIBILITY CONTRACT READY`。Terminal Compatibility 尚未实现；本收尾仅冻结设计与依赖，不修改 production/tests/config，不启用 v3 writer。
- Won settlement：仅 `next Run.phase=won + previous terminalDisposition=not-applicable` 可正常结算为 `settled`。首次 completion 按 exact Stable-ID equality append once；Replay 不重复；保留原顺序及未知合法历史 ID，不 trim/normalize/catalog-filter/sort。没有独立 completion payout。
- Completion/Benben：本关无 record 保持 absent；`unavailable + N -> unavailable + 0`；`available + 0`、`used + 0` 保持，不撤销 entitlement、不重新开放 used、不制造零值 history。
- Failed settlement：只累计最终 settled Failure。无 record 以 `unavailable + 0` 参与本次计算；未达 threshold 时 append/in-place 更新为 `unavailable + N+1`，本次达到时为 `available + 0`；available/used 不再累计。pending、Lucky/Revive survival、Restart、abandon 与 technical persistence failure 不计数。
- Consecutive semantics：settled Failure increment；completion 是唯一 streak reset；Restart/abandon 不 increment 也不 reset；pending/Lucky/Revive 不 increment。不得新增第二种 reset event。
- Idempotency/legacy：仅 `not-applicable + won|failed` 可 settlement；already settled 不得重复 completion/streak/Benben 变化；`legacy-excluded` 不追溯结算。Legacy failed 可 Retry 但不补 streak；legacy won 不推断 completion、Benben、Reward 或 progression。
- Composition/atomicity：`Run transition -> S4-06 Reward compatibility -> S4-07 terminal settlement -> complete candidate -> S4-08 Save v3 guarded persistence -> publish`。最后一个 Safe 的 Reward 必须先 claim；S4-07 不处理 Reward payload、Coins、Items 或 oneTimeClaimIds。validation/config/reward/revision/runId/lease/storage 任一失败均不得发布半完成状态。
- Threshold：S4-07 只消费已验证的 positive safe integer；missing、0、negative、fractional、NaN、Infinity、unsafe 全部拒绝，不 clamp/hardcode/UI-authority/Save-persist/load-recompute。历史 `unavailable + N` 仅在下一次真实 Failure 使用当时有效 threshold；先判断 `N >= threshold - 1`，避免 safe-integer overflow。
- Benben record：每 level 最多一条；exact ID equality；保留无关/未知历史 records 与原顺序；matching record 原位替换，新 record deterministic append；duplicate 或非 canonical status/streak 必须拒绝，不静默修复。
- Activation-critical blocker：当前无 frozen numeric threshold、production per-level/global terminal config，generation config 也不拥有该值。因此 S4-08 前必须完成 `S4-08A — Validated Terminal-Settlement Configuration Authority`，提供 authoritative threshold source、positive-safe-integer validation、global/per-level resolution 与 missing-config safe rejection；不得把 threshold 写入 Save，也不得实现 Benben use、Level catalog、Shop 或 UI。
- 正式依赖顺序更新为：`S4-07 Terminal Compatibility Implementation -> S4-08A Validated Terminal-Settlement Configuration Authority -> S4-08 Atomic Runtime / Save v3 Activation -> S4-09 Compatibility Integration Gate`。S4-08A 是 writer activation 硬前置，不得为保持旧编号跳过。
- Implementation test contract：覆盖首次/Replay completion、unknown IDs/order、Benben reset/preservation、first/increment/threshold=1/crossing/available/used/threshold change/overflow、settled/legacy/Retry idempotency、movement/Airplane/failure/Reward-before-terminal/Lucky/Revive composition、invalid threshold/duplicate/noncanonical authority、immutability/no-aliasing、S4-06 与 Stage 1–3 regression。
- Mutation sanity：至少证明移除 settled gate、completion 错误撤销 available、crossing 不清 streak、Retry 再 increment、legacy 可 normal settle、threshold=1 不解锁，分别使对应测试失败；所有临时 mutation 必须恢复且不得提交。
- Design closeout 当时的 Recovery 入口是 S4-07 Implementation；该入口现已完成并由上方 S4-07 PASS/CLOSED 记录取代。当前恢复必须以“唯一下一行动”和最新 closeout 为准，不得重新执行 S4-07。

### Stage 4 / S4-06 — Reward Compatibility — PASS / CLOSED

- 人工验收结论：`PASS — S4-06 MERGED, MAIN CI GREEN`。Implementation / merged baseline `bf46484fab175cdef0ed588ee2d915b8d8f6ecb0`；PR #27。
- 已实现的纯能力：`old Board + next Board` 推导 newly-explored Safe；按 deterministic row-major 领取 Reward；计算 Coins/四类 Item、同步 `oneTimeClaimIds` 与 Reward claimed facts；多 Reward all-or-nothing；invalid authority/Board transition 与 safe-integer overflow 整体拒绝。
- 组合与不可变证据：真实 `moveCharacter` 与 `createAirplaneCandidate` pure composition 覆盖单/无 Reward、revisit、Mine/pending、multiple/mixed Reward、Airplane 消耗后 Item grant、last-Safe-won handoff；输入不 mutation、输出不 alias、rejected 不携带部分或 publishable state。
- 冻结边界：Reward eligibility 只来自 old/new Board 的 Safe exploration delta；claimed Reward 不重复发资产；claim 顺序固定 row-major；Reward 输出保持原顺序；one-time claim ID 与 claimed/asset grant 同步。`RewardClaimAssets` 只是短命 `inventory / coins / oneTimeClaimIds` value，不是 Account、没有 lifecycle/persistence/identity，未创建 shadow Account。
- S4-06 closeout 当时未实现 production Reward gameplay/persistence wiring、terminal settlement、Reward generator、Level/Shop/Benben、Save v3 production write 与 Stage 4 economy activation；其中 pure terminal compatibility 已由后续 S4-07 PASS/CLOSED 完成，其余 production activation 边界仍未改变。movement/Airplane production wrappers 尚未调用 Reward compatibility；S4-06/S4-07 都是 S4-08 writer activation 的前置能力，不是 activation。
- Runtime/writer 保持：production `GameState` root 未切换，production Account 未扩展 Stage 4 authority，`CURRENT_SAVE_VERSION = 2`，v3 writer `DISABLED`，Stage 2 coordinator/guarded persistence authority 未改变。
- 验证证据：Local Architecture/TypeScript PASS；Unit 654/654、Integration 90/90、Build、Playwright PASS。Independent Reviewer PASS；PR required Linux Quality run `34817282425` Success；main Linux Quality run `34817412488` Success；Reverse Scan PASS，临时 mutation、debug、docs/config/schema/version change、Manager/framework 与 production persistence leakage 均未进入 implementation。
- S4-06 closeout 当时的下一硬前置是 S4-07；S4-07 Design/Implementation 现已 PASS/CLOSED。当前依赖顺序和唯一入口以上方最新 S4-07 closeout 为准：`S4-08A -> S4-08 -> S4-09`，不得重新执行 S4-07。
- S4-06 closeout 当时冻结的 S4-07 设计要求（Reward 先于 terminal、won/failed settlement、idempotency、overflow/invalid config、legacy exclusion、Retry 不重复累计）现已由 S4-07 实现并保留为合同，不再是待办入口。
- Historical Recovery superseded：S4-06 当时记录的“terminal 未实现 / 唯一 S4-07 Design Review”已失效。当前 Recovery 必须恢复 S4-07 PASS/CLOSED、production persistence 尚未接线、version 2/v3 writer disabled、threshold authority 缺失，以及唯一 S4-08A Design Review。

### Stage 4 / S4-06 — Reward Compatibility Design Review — PASS / CLOSED

- 人工验收结论：`PASS — REWARD COMPATIBILITY CONTRACT READY`。这是 DESIGN CONTRACT CLOSED；Reward claim gameplay、Reward generator、terminal settlement 与 production persistence 接线均未实现。
- Newly explored 只由 `old Board + next Board` 纯计算：old unexplored Safe -> next explored Safe；使用 deterministic row-major，不改 Stage 1 movement/Airplane API，不保存 exploration delta。只匹配该 delta 中 `claimed === false` 的 Reward；旧 explored/已 claimed 不重复领取；identity 仍为 `runId + coordinate`，无 rewardId。
- 同一 exploration transition 的多 Reward 必须先完整验证并完整计算，再一次性返回全部 assets 与 claimed facts；任一 invalid authority、one-time relation、safe-integer overflow 或 Account asset validation failure均整体拒绝。禁止 per-reward commit、partial payout、partial claimed state、clamp 或静默修复。
- Shadow-Account prohibition：S4-06 primitive 只接触短命 `RewardClaimAssets`（或等价值）中的 `inventory / coins / oneTimeClaimIds`，以及 `rewards / old Board / next Board`；成功返回 `nextInventory / nextCoins / nextOneTimeClaimIds / nextRewards / claimedCoordinates`。它不是 Account，不拥有 identity、revision、persistence、completed IDs、Benben 或 lifecycle；禁止 `FutureAccountState`、`RewardAccountState`、generic Account authority/constructor、generic patch/deep merge。S4-08 再由唯一 Account authority 的明确 adapter 应用结果。
- Asset contract：Coins 与四类 Item grant 均检查加法后的非负 safe integer；任一 overflow 整笔拒绝。`claimed=true` 与资产变化同一纯结果。non-null `oneTimeClaimId` 成功时必须同时加入 claim IDs；未 claimed 但 ID 已存在、claimed 但 ID 缺失、Attempt 内重复 non-null ID 均为 invalid authority，gameplay 不负责修复。
- Determinism：newly-explored 与 claim processing 均 row-major；Reward 输出数组保持原顺序；新 claim IDs 按实际领取 row-major 追加；不调用 RNG，Airplane 自身遍历顺序不得改变资产结果。
- Composition：movement/Airplane 的 Run transition 可先产生 won，再按 old/new Board claim Reward，最后把完整中间结果交给 S4-07 terminal settlement。最后一个 Safe 的 Reward 不得因已经 won 而跳过；Airplane 自身 inventory/usage 与全部 Reward 变化最终必须进入一个 candidate。Detection/Lucky/Revive/Mine/pending/failure 不探索 Safe，不触发 Reward claim。
- Error/idempotency：至少区分 claimed、nothing-to-claim 与 rejected（invalid authority/board transition/asset overflow）；nothing-to-claim 是正常结果，rejected 不携带部分结果。旧 explored 无 delta、claimed=true 无 payout；stale revision/runId 最终由 S4-08 authority-source gate 基于 committed Attempt 拒绝，不能信任客户端 claim truth。
- Persistence atomicity：最终链为 committed authority -> exploration -> Reward claim -> S4-07 terminal settlement -> complete GameState candidate -> Save v3 mapper -> guarded commit -> publish。Reward/terminal/revision/storage/lease/ownership 任一失败均不得发布 Safe explored、claimed、资产、claim ID 或 Item 消耗的部分结果；不设计 compensation transaction。
- Farming boundary：同 Attempt 同 Reward 仅一次；新 Attempt/Replay 可有新 Reward，失败后已合法获得资产保留。不新增 cooldown、daily cap、diminishing return 或 replay penalty；这些仍是 balance/farming 风险。
- Implementation test contract：movement 单 Reward/no Reward/claimed idempotency、Coins 与四 Item grant及 overflow、one-time 同步与非法关系、Airplane multi/mixed、整体 rejection、last-Safe-won handoff、非探索路径不 claim、row-major、immutability/no-aliasing 与 Stage 1–3 全回归。Mutation sanity 至少攻击 claimed gate、one-time update、overflow、Airplane all-reward 与 rejection atomicity，临时 mutation 不提交。
- Recovery：新 AI 仅读正式 repository authority 与 Git history，必须恢复 S4-05 CLOSED、S4-06 Design PASS/CLOSED、Reward generator 未实现、old/new Board delta、row-major/all-or-nothing、no shadow Account、primitive 仅操作 assets/rewards、movement/Airplane persistence 未接线、terminal 留 S4-07、v3 writer disabled/version 2，以及唯一 S4-06 Implementation。存在 GAP 时只修 docs。

### Stage 4 / S4-05 — Runtime Value & Validation Foundation Implementation — PASS / CLOSED

- 人工验收结论：`PASS — S4-05 FOUNDATION IMPLEMENTED, V3 WRITER STILL DISABLED`。Implementation commit `bc38b094d814b077951f5e5ffc2171ecda388287`；PR #24；merged stable main baseline `5ecb4b5d5f51b7fa50c2168c6a1ea87f27762473`。
- 实现范围仅为小型 future Runtime value/validation foundation：扩展 Account value construction；`replaceInventory(account, inventory)` 不可变替换四种 Item 库存并保留 Coins、completed IDs、one-time claims、Benben facts；Reward 与 terminal-disposition runtime value construction/validation 已建立，但未接入 Reward claim、terminal settlement 或 production gameplay。
- Future authority 方向不变：`GameState = account + currentAttempt | null`，但 production `GameState` root 尚未切换；没有创建第二套完整 future GameState authority。`legacy-excluded` 仍只能由可信旧版本迁移路径产生，普通 gameplay/外部 v3 不得伪造。
- Writer 状态不变：Save v3 DTO/validator/migration 可复用这些 value contracts，但 production v3 load/write 仍 DISABLED，`CURRENT_SAVE_VERSION = 2`，Stage 2 coordinator/guarded persistence authority 未改变。S4-08 前不得启用 writer。
- 已验收 implementation evidence：新增 targeted tests 27；Unit 630/630、Integration 82/82、Total 712/712；Architecture/TypeScript/Build PASS，Playwright 1/1 PASS。`replaceInventory` mutation sanity 在移除 Account facts 保留时使对应测试失败，恢复后 8/8 PASS，mutation 未提交。Independent Reviewer PASS；branch run `34576687054`、PR run `34576964399`、main run `34577091502` 均 Success。
- Reverse Scan：无 production GameState root switch、v3 writer/version change、Reward/terminal gameplay、Reward generator、Shop/Level/Benben gameplay、Manager/Bus/framework、第二套 persistence path，Stage 0–3 frozen contracts 未修改。
- 后续依赖顺序保持：`S4-06 Reward Compatibility -> S4-07 Terminal Compatibility -> S4-08 Atomic Runtime/V3 Activation -> S4-09 Compatibility Integration Gate`。Reward 与 terminal compatibility 必须先于 writer；所有既有操作必须无损保留 `benbenByLevel`。
- Recovery：新 AI 仅从正式仓库资料与 Git history，必须恢复 Stage 0–3 FROZEN、S4-04 CLOSED、S4-05 Design/Implementation CLOSED、future Runtime 方向、上述 S4-06→S4-09 顺序、writer disabled/version 2，以及唯一 S4-06 Design Review。缺失时停止并只修 authority docs。

### Stage 4 / S4-05 — Aggregate Runtime & Lifecycle Foundation Design Review — PASS / CLOSED

- 人工验收结论：`PASS / CLOSED — RUNTIME FOUNDATION CONTRACT READY`。Design Review 为只读工作；production/tests/config/runtime/schema changes = 0，未启用 v3 writer，`CURRENT_SAVE_VERSION` 仍为 2。
- Future Runtime authority 冻结为 `GameState { account, currentAttempt: AttemptState | null }`。Account 始终存在；`currentAttempt = null` 是真实 account-only；非 null 是唯一 current attempt。禁止 fake Run、多 resumable attempts、run/runItems 独立 nullable 或第二套完整 Runtime authority。
- Attempt 唯一拥有 `runId / levelId / generationProvenance / run / runItems / rewards / terminalDisposition`；revision 继续属于 persistence context。Future Account facts 为 `inventory / coins / completedLevelIds / oneTimeClaimIds / benbenByLevel`。
- Item inventory 更新必须使用类似 `replaceInventory(account, inventory)` 的最小纯更新，完整保留其他 Account facts；不得要求每个 Item 重建或理解 Account 全部字段，不建立 generic patch/Manager/framework。
- `legacy-excluded` 只能从严格旧版本验证与可信迁移内部路径进入 Runtime；普通外部 v3 与普通 gameplay 不得声明或伪造。不得增加 persisted trust flag 或放宽普通 v3 validator。
- First Writable Gate 依赖已重新审计：movement 与 Airplane 已能探索 Safe、产生 Victory；若在 Reward claim 与 terminal settlement compatibility 前启用 writer，将产生丢资产或 `won + not-applicable` 等非法候选。因此旧 writer-first 顺序不安全，禁止为保留旧计划放宽 Save v3 合同。
- 冻结实施顺序：`S4-05 Foundation Implementation -> S4-06 Reward Compatibility -> S4-07 Terminal Compatibility -> S4-08 Atomic Runtime/V3 Activation -> S4-09 Compatibility Integration Gate`。S4-08 前 v3 production writer 始终 DISABLED。
- Benben gameplay 不属于 writer 前置依赖；但所有现有操作必须无损保留 `benbenByLevel`，terminal settlement 必须处理冻结的 failure streak / entitlement 影响。Reward generator、Shop、Level 与 Benben gameplay 仍需后续独立批准。
- Design closeout 当时的 Recovery 要求：新 AI 仅从正式 repository authority、Git history 与 frozen tags，应能恢复 Stage 0–3 FROZEN、S4-04 CLOSED、S4-05 Design CLOSED、future Runtime direction、Reward/terminal compatibility 先于 writer 及 v3 writer disabled；当时入口为 S4-05 Foundation Implementation，现已完成。当前依赖顺序与唯一入口以上方当前状态为准。

### Stage 4 / S4-04 — Save v3 DTO, Strict Validation & Pure Migration — PASS / CLOSED

- 人工验收与技术审计已完成：PASS — S4-04 IMPLEMENTED, V3 WRITER STILL DISABLED。Implementation commit `ed784f50f41cd905a52401ed18f10c35df171634`；PR #20；merged implementation baseline `24724e527e030e49db3bbcca7919d281c74920ef`。本 docs closeout 起始 HEAD/origin/main/实际 remote main 一致、工作区 clean；Stage 0–3 annotated frozen tags 不变，Stage 4 Product Contract FROZEN。
- 已实现仅为 `src/core/persistence/save-v3.ts` 的 DTO representation、strict structural/cross-field validation、pure v2→v3 与既有 v1→v2→v3 路径、account-only DTO、Reward/Benben persisted-state 与 terminal/legacy validation；新增 unit/integration tests 提供 aliasing/immutability 证据。`validateSaveDocumentV3` 返回 validated DTO/invalid issues，`migrateOldSaveDocumentToV3` 返回目标 DTO，不返回新 Runtime 或 publishable gameplay candidate。
- Writer 状态：v3 DTO/validator/migration IMPLEMENTED；v3 production Runtime NOT IMPLEMENTED；v3 authoritative writer DISABLED；CURRENT_SAVE_VERSION = 2。当前 GameState 仍为既有 `{ account, run, runItems }`，production persistence 继续正式 v2 Runtime/writer；能验证 v3 不代表游戏已使用 v3。
- Stable ID 沿用 nonblank 语义：string 且 trim 后长度 > 0；whitespace-only 非法，trim 仅用于 validation，不修改/normalize/canonicalize ID。`" level-1 "` 原样 round-trip；duplicate 按原始 exact string equality，和 `"level-1"` 不同。所有 Stable ID 字段一致，v1/v2 解释不变。
- Migration 只读：保留 revision、inventory、identity、Board/position/phase/encounter/Item facts；缺 provenance 与 Detection seed 保持 null，不补 seed=0；新增 approved fields 使用合同默认值，无 RNG、写盘、slot/head mutation、增 revision 或历史补发。旧 won/failed 为 legacy-excluded，不追溯补 completed/Coins/Reward/Benben failure history。
- Legacy 后续约束：当前普通外部 v3 validator 拒绝自行声明 legacy-excluded，仅严格旧版本 migration 入口可产生。后续 S4-08 Runtime/V3 activation 必须明确 migration-created legacy 如何进入 future Runtime、authoritative writer 是否及何时允许保存 legacy、如何可信恢复；不得因接线方便放宽普通 v3 terminal invariants。此为后续 integration constraint，不是 S4-04 blocker。
- 已验收 implementation evidence（历史证据，非声称本轮重做 mutation）：新增 targeted 82/82；Unit 603/603、Integration 82/82、Total 685/685；Architecture/TypeScript/Build PASS，Playwright 1/1 PASS。六项 mutation（ID whitespace、legacy terminal、Mine Reward、revision、unknown field、null provenance）均实际使对应测试失败，恢复后 PASS，无 mutation 提交。Independent Reviewer PASS，独立重跑 82 tests。
- Implementation CI：branch Linux Quality run `34569840682` Success；PR run `34569955475` Success；main run `34570112091` Success。可由 PR #20 / Git history 恢复。本轮 docs-only quality/Reviewer/PR/main CI 单独执行并记录在 closeout PR/最终报告，不冒用旧门禁。
- Reverse Scan：无 GameState shape/Account runtime expansion、production AttemptState、v3 production mapper/reconstruction/writer/coordinator、Reward generation/claim、Shop/Level/Progression/Benben/terminal settlement gameplay、Manager/Bus/Repository。Stage 0–3 frozen behavior 未修改，Stage 3 gameplay 与 Stage 2 authority chain 保持。
- S4-04 当时的 Recovery 证据：正式资料可恢复 Stage 0–3 FROZEN、Stage 4 Product Contract FROZEN、S4-02 CLOSED、S4-03 CONTRACT FROZEN、S4-04 PASS/CLOSED、DTO-only scope、writer disabled/version 2/旧 Runtime、account-only validation、只读 migration/legacy、ID 原样保留、未实现 Reward/Benben gameplay、Stage 3 不变及 legacy trusted-source 后续保护。当前唯一入口以上方“唯一下一行动”为准。任何 GAP 仅修 authority docs，不开始 implementation。
- 风险保留：本地 JSON 不能证明历史结算或防篡改；委托 v2 的部分诊断仍使用 v2 paths；localStorage 无 atomic CAS、4096 search budget、catalog/farming/Phaser observation 不变。回滚本 closeout 为独立 revert docs PR，不移动 frozen tags、不回滚已验收实现。

### Stage 4 / S4-03 — Persistent Facts & Save v3 Contract — PASS / CLOSED

- Elio 已人工审计批准：DESIGN CONTRACT APPROVED / SAVE V3 CONTRACT FROZEN（2026-09-11）。本段记录 S4-03 当时设计收尾：当时 Save v3 未实现；当前 DTO 实现进展以上方 S4-04 CLOSED 为准，production writer 仍 disabled。Reward/Coins/Shop/Level/Benben/新 Runtime 均未在 S4-03 实现。
- Reality sync：HEAD/origin/main/实际远程 main = `02ec62e0a643679ed68cbfb3d5675744b9034f9e`，工作区 clean；Stage 0–3 annotated frozen tags 不变，Stage 3 = `063ae81c9d49306f69d5d728ba4fcb03ea9687cc`；Stage 4 产品合同 FROZEN、S4-02 CLOSED。起始唯一 Next Action 为 S4-03 Design Review，现随批准更新。
- 正式合同唯一正文：Addendum §10。未来 GameState 始终有 account + currentAttempt null/object；Attempt 同属 runId/levelId/provenance/Run/RunItem/rewards/terminalDisposition；revision 只在 persistence context。无 fake waiting Run、独立 nullable、多个 resumable attempts 或第二 aggregate。
- 持久事实：Account inventory/coins/completedLevelIds/oneTimeClaimIds/benbenByLevel；Attempt identity/provenance/run/runItems/rewards/terminalDisposition。unlocked/affordability/remaining quotas/eligibility 派生；无 history/metadata/futureData。未知但合法历史 IDs 保留；库存更新必须保留完整 Account，允许 replaceInventory 等小型纯 helper，不建 framework。
- Benben canonical：仅 unavailable 累计最终失败；到阈值 available 且 streak=0；available/used 必须 streak=0、不再累计，used 永久；完成清 streak 不撤销 entitlement。统一八邻域，Hidden Mine 未插旗优先、再已插旗，row-major 首个，通过 revealMine；无 persisted RNG，不读写 Detection seed/不消费 Mine RNG；无目标或 commit 失败不变。
- Reward：attempt 内 coordinate 唯一，identity=runId+coordinate，无 rewardId；固定 coordinate/payload/claimed/oneTimeClaimId。仅 Safe；claimed/explored/Account one-time claim 交叉一致；非法数据拒绝，不修复/补发。Reward 从实际 generation seed domain separation 派生独立 stream，不消费 Mine RNG；无 reward seed/state/version 存档字段，具体常量留生成 Task。
- Terminal：Run.phase 唯一 outcome；active/pending 为 not-applicable，新 won/failed 为原子 settled，旧 migrated terminal 为 legacy-excluded；无正常 committed unsettled，无 completion payout，不追溯补历史资产/completion/streak。
- v3 完整 DTO/strict unknown fields/numeric/null/cross-field 解释见 Addendum §10.7–10.8。Runtime 与 DTO 显式映射/重建、不共享可变引用；account-only 为真实 null，不伪造 Run。
- Migration：strict v2 -> pure v3 -> strict validation/reconstruction；保留 revision/inventory/Run/Item/identity/provenance，coins=0，completed/claims/Benben/rewards=[]，缺 provenance=null。v1 必经既有 v1→v2；只读、无 RNG/写盘/增 revision/历史伪造。v1/v2 旧解释不变。
- Writer gate：CONTRACT FROZEN != WRITER ENABLED。完整 DTO/validation/migration/aggregate/mapper/reconstruction/Item Account 保留/no-loss/guarded v3/identity 防线与 quality/Reviewer/Linux gate 完成才最终原子接线；不得让新事实被 v2 丢弃、不得临时 v3。现 writer DISABLED。
- Stage 3 gameplay/occupancy/RNG/Refresh/Restart/Retry 不变。未来 public mutation = intent + expectedRevision + expectedRunId/null -> read committed authority -> validate -> candidate -> existing guarded commit -> publish；不信任 old GameState + latest revision，不创建 Repository/Bus/engine。
- 本段所载早期实施顺序已被后续 S4-05 First Writable Gate 审计取代；当前依赖顺序与唯一入口以上方当前状态为准。任何 main commit 不得让 authority 无法无损保存；门禁依赖不足应停，不提前实现或开放 writer。
- 本次 scope：仅本状态文件与现有 Addendum，production/tests/config/runtime/schema implementation/writer enablement = 0。Recovery 必须可从正式文档恢复 Addendum §11 全部 20 类事实；实际 local quality/independent Reviewer/branch-PR-main Linux 证据由本 closeout PR/Git history 与最终报告记录，不预称通过。
- 已知限制保持：localStorage 非 atomic CAS、本地篡改、4096 搜索预算、catalog 兼容、farming/Phaser observation；不新增防刷或 speculative fields。回滚仅独立 revert 本 docs PR，不动 frozen tags。完成后停止，不进入 S4-04。

### Stage 4 / S4-02 — Authoritative Aggregate & Lifecycle Foundation Design Review — PASS / CLOSED

- Elio 于 2026-09-10 人工验收批准：DESIGN CONTRACT APPROVED；production implementation = 0、tests implementation = 0、无 Save v3、无 Stage 4 gameplay implementation。
- 起始 Reality sync：HEAD/origin/main/远程 main 为 `adec768ad12fc202022dc0cc57e31e905afd4be9`，工作区 clean；Stage 0–3 FROZEN，stage-3-frozen 保持 `063ae81c9d49306f69d5d728ba4fcb03ea9687cc`。此前 S4-02 仅只读设计，无 repository 修改。
- 未来唯一 Runtime：GameState { account, currentAttempt: AttemptState | null }；Account 始终存在，无局不伪造 waiting Run，不做多个 nullable 或多 resumable attempts。Attempt 同时拥有 runId/levelId/Run/RunItemState/必要 provenance；revision 属于 persistence context。
- 兼容：aggregate shape 是显式 frozen-boundary API change；Stage 3 gameplay/RNG/Refresh/Restart/Retry 行为不变。Item 更新库存必须保留 Account 其余事实，禁止 inventory-only 重建覆盖扩展账户。
- account-only 允许局外 Shop/选关/start/progression/Replay eligibility；不允许 move/Item/current-cell gameplay query/Retry。Shop gate 为 currentAttempt null。菜单导航不改变 authority；abandon 成功提交才清 attempt；failed Retry 原子替换，不能先清空；Replay 新建 attempt。
- terminal：Run.phase 仍是唯一 outcome；settlement 仅表示 Stage 4 经济/progression 处理，适用结算关闭后才能 dismiss/Retry/Next。旧 terminal 必须 legacy-excluded，不追溯补经济、进度、streak，不伪造已结算。
- Save v3 未实现且尚不可写；先完成 persistent facts/validation/migration/合法组合设计，不开放临时 writer、不建 reserved/futureData。公共 mutation 方向为 intent + expected revision + expected runId/null -> read committed authority -> identity validation -> pure candidate -> existing guarded commit -> publish。
- 明确尚未实现：nullable Runtime、AttemptState、expanded Account、Coins、completedLevelIds、Reward/terminal/Benben facts、Save v3、新 Stage 4 mutation boundary。完整批准合同见 Addendum §9；本次不修改 P1–P4，不执行 S4-03。
- 收尾门禁：docs-only diff、完整 local quality、独立只读 Reviewer/Recovery、branch/PR/main Linux Quality；实际证据见本 closeout PR/CI/Git history，不以历史测试冒充。回滚使用独立 revert closeout PR，不移动 Stage 0–3 tags。

### Stage 4 / S4-01B — Product Contract Freeze Closeout

- S4-01 Architecture Review、S4-01A Product Contract Review 已完成；Elio 于 2026-09-10 明确批准 P1–P4，产品合同 FROZEN。S4-01B 仅文档收尾，不代表 Stage 4 implementation 或 S4-02 已完成。
- Reality sync：Stage 0–3 FROZEN；已核验 main/origin/main/远程 main 与 annotated `stage-3-frozen` 均为 `063ae81c9d49306f69d5d728ba4fcb03ea9687cc`，起始工作区 clean。保留 Stage 3 原标签不移动。
- 正式 authority：`09_Stage_4_Product_Contract_Addendum_v1.0.md` 为经批准的 Specification §§5–9 补充；不改写 frozen Specification v1.0，其余合同继续有效。
- P1：首关开放，完成开放 catalog 下一关，completed 永久/可 Replay，末关无 Next；unlocked 派生，权威 start 验证资格，不保存双份 progression truth。
- P2：Benben 按 levelId、连续最终失败阈值取得一次资格；救济/pending/restart/abandon 不算失败；未使用资格保留、不跨关不复制；完成清 streak 不撤销资格；成功使用永久 used，Replay 不再发。
- P3：仅 active on-board/occupancy，八邻域排除中心、边缘裁剪，复用 Mine truth/revealMine；不耗 Detection 库存/额度；无新目标不耗资格、不改 used、不推进随机生命周期；无地图缓存/Solver/独立保存链。
- P4：最多一个 current/resumable attempt；菜单不 abandon；跨关先无副作用预检，再 abandon committed 后 start；资产保留、attempt facts 不转移；start 失败留无 attempt，不复活旧局；禁止局中 Shop 补货再回来。
- 技术结论：无独立 completion payout；显式 Save v3 方向（尚未实现），v1/v2 解释不变；v2 迁移保留真实有效 facts、不补 Coins/Reward、不猜 completion/Benben/历史结算，只读，首次真实 mutation 才写新版本。
- Ownership direction：Account 拥有库存/未来 Coins/completed/永久 claims/按关 Benben；attempt 拥有 Board/Run/RunItem/rewards/terminal settlement；unlocked/eligibility/affordability/remaining quotas 派生。字段尚未实现；继续单一 GameState -> explicit DTO -> guarded persistence -> committed -> publish。
- 风险：部分领 Reward 后 abandon/restart/replay 的新随机收益属于 balance/farming risk，不是同一 Reward duplicate-claim bug；FR-014 保留观察，不新增任何限额或防刷策略。
- 验证/恢复：本 Task 使用 docs-only diff、完整 quality、独立 Reviewer/Recovery、branch/PR/main Linux gate；实际结果由本 closeout PR 与对应 CI/Git history 检索，不以旧 Stage 3 证据冒充。回滚为独立 revert closeout PR，不改 frozen tags。

## 最近完成任务

### Stage 3 / Task S3-07 — Airplane Implementation PASS

- 验收：implementation 经 PR #12 合并；产品经理接受 Post-merge Acceptance Audit PASS，并批准本次状态收尾。Stage 3 保持 IN PROGRESS。
- Stable implementation baseline：`e104dd02b8dbfdfe174e7477a82d1d00386a00a3`；PR branch `f75d40519bd54c41ebceb434ea86e58d1dd330f8`。Main Linux Quality run `34176075785` Success，完整 quality 步骤已实际核验。
- Authority reuse：`createAirplaneCandidate` / `useAirplane` 复用 Board/Cell truth、RunState、GameState、Account inventory、RunItemState、Save v2 explicit mapper 与 Stage 2 guarded persistence。无 AirplaneState、长期历史、新 position/phase、Save schema change、RNG、Item framework 或新 persistence path。
- Eligibility frozen contract：仅 active 的 waiting/on-board/revealed-mine-occupancy 可用；pending/failed/won 拒绝；inventory.airplane > 0 且 successfulAirplaneUses < 1。
- Region frozen contract：center 必须是棋盘内合法整数坐标，允许 Safe、Hidden/Revealed Mine、Obstacle、Flagged 或未探索 Cell；区域为 center + 既有八邻域，center 只包含一次，超出棋盘部分裁剪，不平移、不要求完整 9 格；不修改 getNeighborCoordinates 排除中心的原语义。
- Transformation frozen contract：Hidden Mine 通过 revealMine 转为 Revealed Mine 并移旗；unexplored Safe 转 explored 且清除错误旗；Obstacle、Revealed Mine、已 explored Safe 保持。Mine identity、区域外 Cell 及 generation 不变，不创建第二套 truth。
- Character/Victory：不调用 moveCharacter，不移动角色，保留 characterPosition 与 hasTakenStep；区域转换全部完成后调用既有 settleRunAsWon，不复制 Victory 判断。允许 waiting + false 在本次原子转换后直接 won。
- Transaction：完整 GameState candidate 同时包含 inventory.airplane -1、successfulAirplaneUses +1、Board 与必要 phase 变化；其他库存/usage/Detection seed 保持。合法无收益区域仍消耗，不返还。Same runId/levelId/provenance、revision N+1，通过 Save v2 与同一 guarded commit 成功后才可 publish。
- Failure atomicity：资格/目标拒绝与 storage/revision/lease failure 不返回 publishable candidate；旧 Runtime 和旧 committed authority 保持。失败可能留下未提交 inactive slot 字节，不将其提升为 authority；不承诺底层存储字节完全未变。
- Audit evidence：实际 diff 仅 2 个实现文件、1 个 helper、2 个测试文件；覆盖三种位置、phase/resource 拒绝、内部/边缘/角落/1x1/窄棋盘、Cell 转换、center 一次、无收益消耗、Victory、一次 guarded commit、三种位置 won reopen 与提交失败恢复。审计只读，未重新运行写盘测试。
- Reverse Scan/limitations：无 Reward/Coins/Tutorial/UI/Phaser 泄漏；无新 schema、RNG、manager/framework 或 storage authority。LocalStorage 非原子 CAS、best-effort single writer 限制不变；Phaser >500 KB 仍为 observation。Active reopen 后再次使用的显式回归可后续增强，当前由 restore 与额度测试组合证明，非 blocker。
- 本次 closeout 仅修改 PROJECT_STATUS，production/test/config/architecture changes = 0。回滚采用独立 revert closeout PR；implementation 可通过 revert 上述 main baseline 的 PR 回滚，不改写 frozen tags。

### Stage 3 / Task S3-05 — Detection Implementation PASS

- 验收：产品经理确认 Implementation、Independent Reviewer、branch/main Linux Quality 均 PASS，并批准状态收尾；Stage 3 保持 IN PROGRESS。
- Detection frozen contract：`createDetectionCandidate` 仅允许 active + on-board 或 revealed-mine-occupancy；waiting/pending/failed/won 拒绝，库存必须大于 0，successfulDetectionUses 必须小于 2。复用统一八邻域且排除中心，只选 Hidden Mine，优先未插旗组，否则从 flagged Hidden Mine 组选择；复用 `revealMine` 揭示并移除目标 Mine Flag，不复制 Cell legality/reveal truth。
- Atomic candidate：经 `createGameState` 验证，原子包含 detection inventory -1、successfulDetectionUses +1、下一次 Detection seed 与一个 Revealed Mine；保持 characterPosition、phase、hasTakenStep、Safe exploration、其他库存/Item facts 不变，不触发 Victory。
- Seed lifecycle frozen contract：`RunItemState.detectionRandomSeed` 为独立 Detection next-use uint32 seed；已有 seed 用冻结的 `createSeededRandomSource(seed).nextInt(candidateCount)` 选择，候选组保留统一邻域顺序；下一次 seed 为 `(selectionSeed + 1) mod 2^32`，不是 Mulberry32 internal continuation。相同 seed/Board/order 可重放；不得静默改变此合同。Stage 1 RNG algorithm、rejection sampling、Mine placement 与 generation RNG/provenance 均未修改。
- Unknown seed：null 不伪造为 0；通过可注入 initializer（生产使用独立 crypto entropy）在临时候选中取样，只有成功 committed authority 才记录初始化及推进后的 seed。状态/库存/额度拒绝或无候选不调用 initializer；commit failure 丢弃临时候选，旧 authoritative seed 仍为 null，不承诺临时 entropy 调用可回滚。
- Save v2 persistence chain：`useDetection` -> GameState candidate -> explicit Save v2 mapper -> existing guarded persistence coordinator -> successful commit -> publish；维持 same runId/levelId/provenance 与 revision N+1。没有新 schema、migration、storage/commit path；refresh/reopen 恢复 Board、inventory、usage 与 Detection seed。
- Failure atomicity：拒绝、无候选、seed failure、storage failure、stale revision 或 lost ownership 均不返回 publishable candidate；commit failure 不公开 target，旧 Board/inventory/usage/seed authority 保持。Core candidate 仅为内部组合材料，不可在 commit 前发布。
- Evidence：新增 unit 22 + integration 7 = 29/29 PASS；Independent Reviewer PASS 并独立复跑 29/29。完整 Unit 476/476、Integration 50/50、Total 526/526，Architecture/TypeScript/Build/Playwright PASS。
- Stable baseline：branch `0a767f0bd398511ecb4b6670b3bb4efe05f4e0d5`；PR #9 合并后 main implementation `b367fa04f80ce3bff954c533c081ec35214e02e4`；branch/PR/main Linux Quality runs `34171926068` / `34172070180` / `34172206171` 全部 Success。
- Reverse Scan：无 DetectionState/Manager、Item/RNG framework、第二套 Board/Mine truth、其他 Item gameplay、UI 或 Stage 4 leakage。Known limitation：沿用 localStorage 非原子 CAS、best-effort single writer + stale-write rejection；不提供绝对互斥。Phaser >500 KB 仍为 observation。
- 本次 closeout 仅修改 PROJECT_STATUS；production/test/config/architecture changes = 0。回滚通过独立 revert closeout PR；implementation 回滚点为上述 main implementation commit，不重写 frozen tags。

### Stage 3 / Task S3-04 — PASS

- 验收：产品经理于 2026-09-08 确认 implementation 通过 Technical Review 并批准 closeout；独立 Reviewer PASS，无 findings。
- revealMine frozen boundary：`revealMine(board, target)` 仅将 Hidden Mine（可带普通 Flag）转换为 Revealed Mine，移除 Flag，保持真实 Mine 身份、Safe exploration 与非目标 Cell 引用；已 Revealed Mine 返回 unchanged，Safe/Obstacle 返回 not-mine，非法或越界目标返回 out-of-bounds，拒绝/unchanged 不产生新 Board。
- Pending survival frozen boundary：`resolvePendingMineEncounterAsSurvived(run)` 只消费当前 pending encounter 的 target，不接受外部任意 target；目标必须仍是未插旗 Hidden Mine。一次构造目标已揭示、position 为 revealed-mine-occupancy、phase active、hasTakenStep 保持 true 的 Run；不得生成 revealed Board 搭配旧 pending phase 的中间状态。active/failed/won 与重复结算拒绝；不触发 Victory，不扣库存或额度。
- Authority ownership：Board/Cell 是 Mine/reveal/Flag 唯一真值；Run 拥有 encounter、position、phase 与 first-step facts；GameState 聚合 account/run/runItems。Primitive 返回值仅为纯组合材料，不是 publishable persistence success；未来 Item command 负责 eligibility、inventory/runItem update 与完整 GameState candidate，再沿既有 guarded coordinator commit 成功后 publish。
- Authority Reuse First：优先复用已有状态、transaction boundary、persistence aggregate；不创建 LuckyState、ReviveState、ItemManager、EncounterManager 或第二套 Mine/Board truth，不建立单 Item 保存、commit 或 migration path。
- Frozen compatibility：Board/Cell truth、RNG、Mine placement、Save v2 schema、Stage 2 coordinator、lease/revision 与 persistence path 均无修改；无新增长期状态或 migration。普通 on-board 仍仅指向 explored Safe；特殊 occupancy 数字 unavailable，离开后不能重新进入 Revealed Mine。
- Tests：新增 unit 19、integration 1，共 20/20 PASS；完整 Unit 454/454、Integration 43/43、Total 497/497 PASS，Architecture、TypeScript、Build、Playwright PASS。覆盖首步/后续/既有 occupancy 的 encounter、拒绝与不可变性、Save v2 explicit mapper round-trip 及无 storage 调用；既有 persistence regression 保持通过。
- Stable baseline：branch `365b03680eb9e854aa9fcff8343f2a3ec7b0b470`，PR #7 合并后 main implementation baseline `0e4c95e04208f10c3f317cc45d3adceaf4d12a25`；branch/PR/main Linux Quality runs `34110395408` / `34110561350` / `34110720466` 均 Success。
- Reverse Scan：无 Item gameplay、UI/animation、Shop/Reward/Stage 4 leakage、通用 framework、新 Save schema 或 persistence path。本次 closeout 仅修改 PROJECT_STATUS；production/test/config changes = 0。
- 回滚：implementation 使用针对 `0e4c95e04208f10c3f317cc45d3adceaf4d12a25` 的 revert PR；本次状态收尾可独立 revert，不改写 frozen tags。

### Stage 3 / Task S3-03 — PASS

- 人工验收与独立审查：产品经理于 2026-09-07 确认 implementation 已通过 Technical Review；独立只读 Reviewer 对实际 diff、tests、scope 与 Stage 1/2 frozen contracts 判定 PASS。
- Save v2 frozen boundary：`CURRENT_SAVE_VERSION = 2`；`SaveDocumentV2` 通过显式 DTO 保存 revision、Account inventory 与可选 active Run 的完整权威事实，包括 full Board snapshot、`CharacterPosition`（含 `revealed-mine-occupancy`）、Run phase、`RunItemState` 与可选 generation provenance。未知 Detection provenance 必须保持 `null`，不得伪造 `seed = 0`。
- Runtime/DTO separation：禁止直接 JSON serialization `GameState`；写入路径固定为 `GameState candidate -> explicit Save v2 mapper -> SaveDocumentV2 DTO -> JSON`。读取必须经 strict DTO validation、Stage 1 Board/Run constructors 与 `createGameState` 重建新的 immutable authoritative Runtime，DTO/Runtime 不共享可变引用。
- v1-to-v2 migration contract：唯一函数 `migrateValidatedSaveDocumentV1ToV2` 只执行纯 DTO-to-DTO migration；流程为 `strict v1 validation -> pure v1-to-v2 migration -> strict v2 validation/reconstruction`。读取 v1 不自动写回、不增加 revision、不修改 A/B slot、head/headBackup，也不发布 migrated save；只有第一次真实 gameplay mutation 才能沿 guarded persistence 路径提交 v2。当前不得建立 migration registry、graph 或 generic migration engine。
- Persistence authority：Stage 2 frozen authority chain 保持唯一且不变；v2 candidate 继续经 JSON serialization、crash-safe A/B snapshot、persistence coordinator、writer lease/revision gate 与 guarded commit，只有 committed success 才可 publish。Storage、commit point、backup recovery、corruption policy、refresh/reopen、Restart/Retry 与 best-effort concurrency contracts 均未被替换；不得建立第二套 gameplay persistence authority。
- 范围控制：未实现 Lucky、Revive、Detection、Airplane gameplay，未新增 Shop、Reward、Tutorial、UI/Phaser 或 migration framework；Stage 1 Board/Cell truth 与 deterministic RNG contract 未修改。
- Tests/evidence：Unit `435/435`、Integration `42/42`、Total `477/477` PASS；Architecture、TypeScript、production build、Playwright 均 PASS。覆盖 v1 read-only migration、migration 后首次真实 mutation 提交 v2 并 refresh/reopen exact restore、DTO/Runtime aliasing、missing Detection provenance、revealed-mine occupancy、strict unknown fields 及 Stage 2 persistence regression。
- Stable points：task branch implementation commit `15bc7aaea46b73b236de0ee5a62701ef327d143f`；Reviewer PASS 后经 PR #5 合并，main implementation baseline `4e850a6be6f963fddb8e31d9db98d55ebe21995b`。
- Linux evidence：branch Quality run `34085547189` Success；PR Quality run `34085974276` Success；main Quality run `34086051800` Success。
- Reverse Scan：未发现第二套 Runtime/Save truth、直接 GameState JSON serialization、fake fallback seed、migration framework、Stage 3 item gameplay 泄漏、Stage 1 RNG 修改或绕过 Stage 2 coordinator 的路径。
- 回滚：通过 PR revert main implementation commit `4e850a6be6f963fddb8e31d9db98d55ebe21995b`；不得放宽 Save v2 strict validation、静默改写 Save v1 或修改 Stage 0/1/2 frozen tags。

### Stage 3 / Task S3-02 — PASS

- 人工验收与独立审查：产品经理于 2026-09-07 验收 PASS；独立只读 Reviewer 对实际 diff、tests、scope 与 frozen contracts 判定 PASS，无 findings。
- Item/Account boundary：`AccountState` 只持有 Lucky、Detection、Airplane、Revive 四种跨 attempt inventory；数量为无人工上限的非负 safe integer，不加入 coins、Shop、Reward 或通用 Account framework。
- Run item boundary：`RunItemState` 只持有 Detection/Airplane/Revive successful-use counters 与显式 Detection uint32 seed；上限继续为 `2/1/1`。Lucky 不新增重复 usage counter；本 Task 不调用、不替换 Stage 1 deterministic RNG，也不建立第二套 RNG 或 item manager。
- GameState boundary：最小 `GameState` 只聚合 `account / run / runItems` 并通过现有 constructors 重建、校验、冻结嵌套 authority；`ItemTransactionResult` 只规定 candidate/rejected 结果形状。只有 candidate 可进入未来 persistence 流程，任何 rejected result 不携带 publishable candidate；不引入 Command Bus、GameManager、DI、event bus 或通用 reducer/framework。
- Revealed Mine occupancy frozen-boundary extension：`CharacterPosition` 新增唯一通用 `revealed-mine-occupancy(coordinate)`；运行时必须位于 Board 内、指向统一 Board truth 中的 Revealed Mine，且 `hasTakenStep = true`。普通 `on-board -> explored Safe` 不变量不变；普通移动可以离开该位置，但不能进入其他 Revealed Mine，离开后不能返回；选择当前占位格为 unchanged；`getCurrentCellMineCount` 返回 unavailable。当前没有实现产生该状态的 Lucky/Revive gameplay。
- Save v1 rejection boundary：Save v1 schema/loader interpretation 保持冻结，`serializeSaveDocumentV1` 遇到 `revealed-mine-occupancy` 必须在 DTO/storage 前结构化返回 `invalid-character-position`，不得静默 downcast、丢失或覆盖新 runtime；coordinator regression test 证明失败不触碰 storage 且不携带 candidate。Account/Run item 新事实必须等待显式 Save v2 接入同一 Stage 2 authority chain。
- Frozen-contract impact：Stage 1 `BoardState`/`CellState` truth、普通 movement/victory/number semantics 均未被替换；Stage 2 storage、revision、lease、commit point、coordinator 与 corruption policies 均未修改。Runtime candidate 仍必须 persist-before-publish。
- Tests：新增 `35` 个 unit tests；定向 `118/118` PASS；最终 Unit `420/420`、Integration `38/38`、Total `458/458` PASS；Architecture、TypeScript、production build 与 Playwright 均 PASS。
- Stable points：task branch implementation commit `41a4827454a9f9d9f341d694ea316d4afe2ac358`；Reviewer PASS 后经 PR #3 合并，main implementation baseline `33fdb3f6fdef741ffb11ba49c628bb9f1c6a5ada`。
- Linux evidence：branch Quality run `34082747494` Success；PR Quality run `34083127157` Success；main Quality run `34083209297` Success。
- 回滚：revert main implementation commit `33fdb3f6fdef741ffb11ba49c628bb9f1c6a5ada`；不得改写 Stage 0/1/2 frozen tags 或通过放宽 Save v1 schema 消除明确 rejection。

### Stage 3 / Task S3-01 — PASS

- 人工验收：产品经理于 2026-09-07 批准 Item Domain、State Ownership 与 Persistence Contract 最终设计；本 Task 为只读设计，production/source/test changes 均为 `0`。
- State ownership：四种 MVP item inventory 是跨 attempt 的 Account authority；Detection/Airplane/Revive successful-use counters 与 Detection deterministic RNG state 是 attempt-local authority；Lucky 不建立普通 usage counter，继续使用冻结的 first-step/pending-encounter 事实。
- Persistence direction：Stage 3 新事实必须进入同一 versioned persistence aggregate；Save v1 interpretation 保持冻结，后续显式引入 Save v2 与 v1-to-v2 pure load-time migration，不建立第二套 Save authority。
- Atomicity：inventory consumption、run-local usage/state、Board/phase/position gameplay result 必须形成单一 candidate，并沿 Stage 2 guarded persistence coordinator 执行 persist-before-publish；任何失败不携带 publishable candidate。
- Frozen-boundary decision：`CharacterPosition` 后续增加唯一通用 `revealed-mine-occupancy(coordinate)` variant，只允许 Lucky/Revive 成功产生且必须指向 Revealed Mine；普通 `on-board -> explored Safe` 不变量与 Revealed Mine 普通不可进入规则保持不变。该状态当前数字 unavailable，refresh 精确恢复，Restart/Retry 清除。
- Lucky product decision：首步踩雷并成功触发 Lucky 后，Mine 变为 Revealed Mine，角色停留在该格并进入通用 revealed-mine occupancy；Lucky 消耗，Revive 不消耗。
- Airplane product decision：active waiting 允许使用，玩家选择合法 target coordinate；角色保持 waiting、`hasTakenStep` 保持 false，3x3 transition 与 Victory 检查保持原子；pending/failed/won 禁止。
- Stage 3 implementation sequence：S3-02 foundation；后续按依赖顺序分别实现 Save v2/migration、统一 reveal primitives、Detection、Airplane、Lucky、Revive，最后执行 Stage 3 integration/freeze gate。除唯一 Next Action 外不得提前执行。
- 审计基线：`8255e0fa25061660e9d982980a7bb93fcb4c323d`；S3-01 无 implementation commit。本 status-only closeout commit 仅记录人工验收、冻结决定与 S3-02 入口。
- 回滚：优先 revert 本 status-only closeout commit；不得修改或重写 Stage 0/1/2 frozen tags。

### Stage 0 / Task S0-01 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`。
- 审计结论：`D:\eliogames` 为正式新项目根目录。
- 保护边界：`D:\MinePilot`、`D:\old_MinePilot` 均为只读历史参考，不得覆盖，不得直接作为新项目代码基础。
- 技术门禁：Windows 10 / Playwright 官方支持问题必须在 S0-02 解决。
- 自动测试：不适用；S0-01 为只读环境审计，无游戏代码。
- 稳定 commit/tag：暂无；审计时 `D:\eliogames` 尚未初始化 Git。
- 回滚点：S0-01 未产生环境或代码写入；审计前磁盘状态保持不变。此次仅更新本状态文档，可通过恢复该文件的上一版本撤销。

### Stage 0 / Task S0-02 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`。
- 本地验证：Windows 10 原生运行 `@playwright/test` 1.62.1 与 Chromium 151；单次 1/1 PASS，重复验证 3/3 PASS。
- 正式路线：Windows 10 原生测试用于开发反馈；GitHub Actions Linux 为权威 E2E 门禁。
- WSL 决策：暂不安装 WSL Linux 发行版；`docker-desktop` 不作为项目测试环境。
- 后续决策：GitHub 仓库公开/私有及 GitHub Actions 预算不在 S0-02 决定，须在创建远程仓库或启用 CI 前由产品经理批准。
- 修改范围：仅在系统临时目录安装隔离的 Playwright 验证依赖和浏览器缓存；未修改项目源码、Windows 功能或 WSL 配置。
- 稳定 commit/tag：暂无；`D:\eliogames` 尚未初始化 Git。
- 回滚点：可移除 `C:\Users\Administrator\AppData\Local\Temp\MinePilot-S0-02`；确认无其他 Playwright 使用后，可清理对应 Playwright 浏览器缓存。

### Stage 0 / Task S0-03 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`。
- 仓库：`D:\eliogames`，默认分支 `main`。
- 本地提交身份：`qingchen171 <293052813+qingchen171@users.noreply.github.com>`；未修改全局 Git 身份。
- 稳定基线 commit：`2be7778eff5f4c2bbe1d9e4058c4d780a832a753`。
- 提交内容：最小 `.gitignore`、六份 Markdown 控制文档和一份 DOCX 控制包；历史目录未纳入仓库。
- 恢复验证：PASS。隔离克隆的 commit 为 `2be7778eff5f4c2bbe1d9e4058c4d780a832a753`，tree 为 `81ba50ea7becb05a9fa150ebad147ea518ce97ef`，必需文件完整且恢复副本工作区干净。
- 后续基线事项：Windows 工作区与 Linux CI 的文本行尾必须通过 `.gitattributes` 明确统一；本轮按产品经理要求不额外修改，交由 S0-04 处理。
- Tag：未创建；Protocol 中的 tag 为后续稳定里程碑候选，S0-03 不需要 tag。
- 回滚方法：使用基线 commit 创建新分支、worktree 或隔离克隆进行非破坏性恢复；不得对用户工作区执行 `reset --hard`。

### Stage 0 / Task S0-04 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`，并接受错误目录执行一次 `npm ci` 的已披露范围偏差。
- 稳定恢复点：commit `a2261ba9cd0f0773e9622aa75f50c8c4e0f3ba51`，tree `efd0f15b73cb22e71b8dbb1eeeaa5e868d95108d`。
- 行尾策略：`.gitattributes` 已统一文本为 LF，Windows 命令脚本允许 CRLF，文档/图片/字体等二进制类型不做文本规范化。
- 锁文件恢复：从隔离克隆运行 `npm ci` 成功；TypeScript、Vitest、Vite build 与 Playwright 浏览器初始化测试全部通过。
- 浏览器证据：Phaser canvas 成功创建，运行时版本为 3.90.0，无 page error。
- 工程流程事故：第一次恢复验证未将命令工作目录切换到新克隆，导致 `npm ci` 在 `C:\Users\Administrator` 既有 Node 项目执行。其 `package.json` 与 `package-lock.json` 未改变，`node_modules` 按既有锁文件重建；若此前存在未声明的额外包，可能已被移除。产品经理知情接受，不要求回滚 S0-04。
- 防错修订：`AI Development Protocol` 已加入工作目录写入门禁；任何可能写盘的项目命令前必须确认当前目录属于 `D:\eliogames`，临时恢复副本必须先核验存在性与 commit/tree 后再显式作为工作目录。
- 性能观察：Phaser production bundle 约 1,198.62 KB（gzip 约 319.57 KB），触发 Vite >500 KB chunk 警告；当前不优化，待真实架构和性能阶段以数据重新评估。
- 未实现内容：没有棋盘、地雷、移动、数字、旗帜、道具、关卡、存档或其他玩法。
- 回滚方法：使用 `a2261ba9cd0f0773e9622aa75f50c8c4e0f3ba51` 做隔离克隆/worktree 恢复；如需撤销本 Task，优先创建 revert commit，不执行 `reset --hard`。

### Stage 0 / Task S0-05 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`。
- 人工证据：在 `D:\eliogames` 执行 `npm run quality` 正常通过；从项目外目录执行质量门禁会被立即拒绝。
- 稳定恢复点：commit `1c2ec68f9981493b5d751c886587df23223a6428`，tree `eff799a0d4543ac123611e0385646fb6adeb3772`。
- 统一门禁：`npm run quality` 依次执行工作目录守卫、TypeScript、Vitest、production bundle 和 Playwright E2E；任一步骤非零即停止并令总体非零退出。
- 自动证据：TypeScript PASS；Vitest 2 个文件、6/6 PASS；Vite build PASS；Playwright 1/1 PASS；完整门禁最终复验耗时 8.536 秒。
- 负向证据：错误目录实际退出码 1 且没有启动 npm 子命令；模拟 `test:unit` 失败时整体退出码 1，build/E2E 未执行。
- 依赖：未新增第三方依赖，冻结版本与 `package-lock.json` 未变化。
- 回滚方法：使用 `1c2ec68f9981493b5d751c886587df23223a6428` 做隔离克隆/worktree 恢复；如需撤销本 Task，优先创建 revert commit，不执行 `reset --hard`。

### Stage 0 / Task S0-06 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`；确认 `npm run quality` 完整通过、Phaser baseline 页面正常且没有提前实现游戏玩法。
- 稳定恢复点：commit `691ba6d90a71c0dd7e7af304d8538f57b858eee6`。
- 架构决策：`08_Architecture_Decision_S0-06.md` 冻结 `core / systems / scenes / config / ui / audio / assets` 职责、允许的依赖方向、Game State 唯一事实来源，以及状态、必要持久化先于视觉结果的原则。
- 自动约束：`npm run quality` 首先执行 architecture boundary check；禁止 core 反向依赖表现/编排层、UI/audio 依赖 systems/scenes、不同 systems capability 任意互引，以及 assets 包含可执行源码。
- 自动证据：architecture PASS；TypeScript PASS；Vitest 3 个文件、10/10 PASS；Vite production build PASS；Playwright Chromium 1/1 PASS。
- 最小实现纪律：没有预建无消费者空目录，没有新增第三方依赖，没有实现棋盘、地雷、移动、道具、存档或其他玩法。
- 已知限制：自动门禁检查导入方向，无法替代对“规则是否被隐藏在表现层”的人工审查；非常规运行时模块加载仍需审查。
- 回滚方法：使用 `691ba6d90a71c0dd7e7af304d8538f57b858eee6` 做隔离克隆/worktree 恢复；如需撤销本 Task，优先创建 revert commit，不执行 `reset --hard`。

### Stage 0 / Task S0-07 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`。
- 远程仓库：`qingchen171/MinePilot`，实际 visibility 为 public；remote URL 为 `https://github.com/qingchen171/MinePilot.git`，本地 `main` 跟踪 `origin/main`。
- 稳定恢复点：commit `ddf614bd81f508f3a7927d85c1474c13bf8c586c`，tree `2e7a03dda5aa4db19a7be4cb2b53d0475adac1df`；从公开远程隔离克隆后 commit/tree 一致且恢复工作区干净。
- 远程权威门禁：`.github/workflows/quality.yml` 的 GitHub Actions `Quality` workflow；仅由必要的 `main` push 和面向 `main` 的 Pull Request 触发，无定时任务。
- Linux 实证：run `33798898077` 在标准 `ubuntu-latest`（实际 Ubuntu 24.04.4 LTS）执行成功；Node 24.16.0、npm 11.13.0、architecture PASS、TypeScript PASS、Vitest 3 文件 10/10 PASS、production build PASS、Playwright Chromium 1/1 PASS。
- 权限与成本：workflow 仅授予 `contents: read`；repository secrets 为 0；不使用 larger/GPU/self-hosted runner，不上传 artifact，不使用 Actions cache；public repository 标准 hosted runner 当前成本为 $0。
- 双门禁纪律：Windows 10 本地 `npm run quality` 为每个开发 Task 的日常门禁；GitHub Actions Linux `Quality` 为远程权威门禁。两者均通过后，开发 Task 才可提交人工验收。
- 跨平台结论：Windows/Linux 暂无阻塞性差异；两端均保留 Phaser bundle >500 KB 警告作为观察项。
- 回滚/禁用：优先 revert S0-07 commit 并推送，以保留历史并移除 workflow；也可在 GitHub Actions 页面禁用 workflow。未经明确批准不得删除远程仓库。

### Stage 1 / Task S1-01 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`；实际执行本地 `npm run quality`，architecture、TypeScript、Vitest 34/34、production build 与 Playwright Chromium 全部 PASS。
- 稳定恢复点：commit `e5db9e3747fdb25271a066e86916c896d1d2f7a7`，tree `b2a12f667e2fba8f24cbde0e2b9809ca6f2038e7`。
- 领域模型：`Coordinate`、`BoardDimensions`、`CellState`、`BoardState`；统一表达 Obstacle、Safe、Mine、Revealed Mine 和普通 Flag 的权威事实。
- 集中不变量：拒绝 Obstacle/mine、Obstacle/explored、Obstacle/flag、safe/revealed mine、explored safe/flag、mine/explored、Revealed Mine/flag、非法尺寸/坐标及 Cell 数量不匹配等组合。
- 边界规则：`isCoordinateInBoard` 统一判断归属，`getCellAt` 对越界统一返回 `undefined`；Board 创建时复制并冻结 Cell 集合。
- 范围控制：Reward 归属暂不冻结；玩家位置留给未来 Run State；未实现状态转换、随机生成、数字、移动、胜负、存档、道具或 UI。
- 自动证据：本地 architecture PASS、TypeScript PASS、Vitest 4 文件 34/34 PASS、production build PASS、Playwright 1/1 PASS；GitHub Actions Linux `Quality` run `33800633060` Success。
- 后续强制约束：外部 JSON/存档/配置必须运行时验证；领域状态只能由集中纯规则转换；后续棋盘规则必须复用统一坐标/边界 API。
- 回滚方法：优先 revert `e5db9e3747fdb25271a066e86916c896d1d2f7a7` 并推送；也可从其父 commit `8b31b011b188914837e20bd68ae0f5082b3ccecd` 创建隔离分支/worktree，禁止 `reset --hard`。

### Stage 1 / Task S1-02 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`；实际执行本地 `npm run quality`，architecture、TypeScript、Vitest 56/56、production build 与 Playwright Chromium 全部 PASS。
- 稳定恢复点：commit `7940bd2a334a3a4bb10b3cee3fe92943dbccd593`，tree `8d6ddfac25ce77bca6f6e1327a332fc9a9d24f30`。
- 统一邻域：`getNeighborCoordinates` 返回中心周围最多 8 个棋盘内坐标，永不包含中心；角落 3 个、非角边缘 5 个、`1×1` 为 0，Obstacle 不改变邻域关系。
- 雷数规则：`countAdjacentMines` 复用统一邻域、`getCellAt` 与 `isMineCell`；Hidden、Revealed、Flagged Mine 均按真实 mine 计数，Wrongly Flagged Safe、Obstacle、explored/unexplored Safe 均不计数。
- 越界语义：合法但位于当前 Board 外的中心坐标返回空邻域/0；修改状态的命令不得沿用空查询作为成功结果，必须独立验证目标。
- 自动证据：本地 architecture PASS、TypeScript PASS、Vitest 5 文件 56/56 PASS、production build PASS、Playwright 1/1 PASS；GitHub Actions Linux `Quality` run `33801841578` Success。
- 后续强制约束：Detection 与其他八邻域规则必须复用统一 API；随机选择必须使用未来可注入、可重放随机源，不得以邻域顺序代替随机。
- 回滚方法：优先 revert `7940bd2a334a3a4bb10b3cee3fe92943dbccd593` 并推送；也可从其父 commit `cd3e1fe35b757b1d07f365281876979bb2922b17` 创建隔离分支/worktree，禁止 `reset --hard`。

### Stage 1 / Task S1-03 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`；实际执行本地 `npm run quality`，architecture、TypeScript、Vitest 73/73、production build 与 Playwright Chromium 全部 PASS。
- 稳定恢复点：commit `a503ef13a90977a3061d5f3bba892fd2b47e9d02`，tree `66c53e52a11f1ba2f4e688e5144d49b24924be46`。
- 领域转换：`setFlagged(board, coordinate, desiredFlagged)` 返回 `changed / rejected / unchanged` 结构化结果；成功进一步区分 `placed / removed`，拒绝区分 `out-of-bounds / not-flaggable`，无变化区分 `already-flagged / already-unflagged`。
- Flag 规则：只有未探索 Safe 与 Hidden Mine 可拥有普通 Flag；Obstacle、Explored Safe 与 Revealed Mine 不可 Flag；Flag 只代表玩家猜测，不改变 Cell 的真实 safe/mine 等事实。
- 不可变性：成功转换产生新 Board，原 Board/Cell 不修改且非目标 Cell 引用保持不变；`rejected / unchanged` 不伪造新 Board，防止副作用层误判状态变化。
- 自动证据：本地 architecture PASS、TypeScript PASS、Vitest 6 文件 73/73 PASS、production build PASS、Playwright 1/1 PASS；GitHub Actions Linux `Quality` run `33802972706` Success。
- 后续强制约束：Scene/UI 只能调用领域转换并消费 Result；UI、音效、持久化等副作用只能响应真实 `changed`；Flag 对移动合法性的影响由后续移动规则统一处理；外部 JSON/存档恢复必须运行时验证。
- 回滚方法：优先 revert `a503ef13a90977a3061d5f3bba892fd2b47e9d02` 并推送；也可从其父 commit `e8298a87bdcc55c9290cd1c1519bd9e04ba394ee` 创建隔离分支/worktree，禁止 `reset --hard`。

### Stage 1 / Task S1-04 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`；接受 waiting/on-board 角色位置、Safe 移动/探索原子转换、Hidden Mine requires-resolution、Flag 安全锁及不限距离的目标规则。
- 稳定恢复点：commit `f813f0058e0ca644a81679638718d64166e25e09`，tree `c1b13c007bcaa5ff450fcff67de7609cf647b499`。
- 状态模型：最小 `RunState { board, characterPosition }`；角色位置为 `waiting | on-board(coordinate)`，waiting 不伪造棋盘坐标，普通 on-board 只能指向 explored Safe。
- 移动结果：`moveCharacter` 只在 `moved` 时返回新 RunState；Hidden Mine 返回 `requires-resolution: hidden-mine` 且不揭雷、不提交位置；越界、Flagged Cell、Obstacle、Revealed Mine 返回明确 rejected，原地目标返回 unchanged。
- 原子性与距离：首次进入 Safe 时位置与 explored 在同一不可变转换中提交；已 explored Safe 可复用原 Board；目标合法性不使用邻域、距离、路径或中间障碍。
- 自动证据：本地 architecture PASS、TypeScript PASS、Vitest 7 文件 96/96 PASS、production build PASS、Playwright 1/1 PASS；GitHub Actions Linux `Quality` run `33804508118` Success。
- 首次门禁问题：第一次完整 quality 在 TypeScript 阶段发现位置工厂返回类型过宽；通过唯一确定性修复——为 waiting/on-board 工厂补充精确显式返回类型——解决，随后完整 quality 全绿，不构成当前 blocker。
- 后续强制约束：Revive 临时站雷必须增加明确特殊状态，禁止削弱普通位置不变量；Hidden Mine 由后续统一 encounter/resolution 规则处理；Scene/UI 不得直接修改角色位置；外部 JSON/Save 恢复 RunState 必须运行时验证。
- 回滚方法：优先 revert `f813f0058e0ca644a81679638718d64166e25e09` 并推送；也可从其父 commit `9c66ef9cbb3eeb4300654c642931c166d5756d1f` 创建隔离分支/worktree，禁止 `reset --hard`。

### Stage 1 / Task S1-05 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`；接受 Run 生命周期、权威 pending encounter、first-step 快照、pending/failed 移动锁与基础 failure 边界。
- 稳定恢复点：commit `d6edd50f80433d4d085a2e2fdd13c9d2f87fb1bd`，tree `c1389410906667cfcccf7c38b88c76164544b677`。
- Run 状态：最小权威事实为 `board / characterPosition / hasTakenStep / phase`；phase 为 `active / pending-mine-encounter / failed`。
- Encounter：保存目标 coordinate 与 `occurredOnFirstStep`；`hasTakenStep` 与 encounter 快照共同冻结历史事实。Encounter 不移动角色、不揭雷、不改变 Board、不消耗道具，且必须指向真实未插旗 Hidden Mine。
- 生命周期门禁：pending/failed Run 不能通过普通 `moveCharacter` 绕过；Hidden Mine 的 requires-resolution 结果携带新的 pending RunState。
- 基础 Failure：`settleMineEncounterAsFailure` 只接受真实 pending encounter；Failure 保留 Board、mine、角色位置与 explored progress，不 restart、不 reroll、不揭雷。
- 自动证据：本地 architecture PASS、TypeScript PASS、Vitest 8 文件 109/109 PASS、production build PASS、Playwright 1/1 PASS；GitHub Actions Linux `Quality` run `33805641623` Success。
- 后续强制约束：Lucky/Revive 消费同一 pending encounter；Lucky 使用权威 first-step 事实；Revive 使用特殊站雷位置；Run-level orchestration 阻止 pending/failed 下的其他命令；不为此提前重构 Board-level Flag API；Save/JSON 必须运行时验证。
- 回滚方法：优先 revert `d6edd50f80433d4d085a2e2fdd13c9d2f87fb1bd` 并推送；也可从其父 commit `24a9e324d56ab4eb9abc960f41732765ca9c8578` 创建隔离分支/worktree，禁止 `reset --hard`。

### Stage 1 / Task S1-06 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`；接受统一胜利判定、`won` Run phase、原子胜利转换及零 required Safe 的分层边界。
- 稳定恢复点：commit `c4bda35dc5a1efc668cf8b26a3f0c9c36f8e86c1`，tree `a9f8c53c76df0964431baf523aeae290e154b6bf`。
- 胜利事实：`areAllRequiredSafeCellsExplored(board)` 只依据 Safe/explored 权威事实；Obstacle、Hidden Mine、Revealed Mine 不属于 required exploration，Flag 不提供胜利贡献。
- Run 生命周期：`RunPhase` 增加 `won`；`settleRunAsWon(run)` 只允许 active 且满足统一胜利条件的 Run 进入 won，pending/failed 不能转 won，won 后普通移动被拒绝。
- 原子转换：`moveCharacter` 首次探索最后一个 required Safe 时，在同一次纯转换中直接返回 won Run；Hidden Mine encounter 不触发 victory。
- 自动证据：S1-06 提交前本地完整 `npm run quality` PASS，Vitest 9 个文件、126/126 PASS，production build 与 Playwright Chromium PASS；GitHub Actions Linux `Quality` run `33806653905` Success。状态收尾提交将再次执行本地与远程完整门禁。
- 后续强制约束：未来所有 explored Safe 转换复用统一 victory rule；Save/JSON 恢复 won Run 必须运行时验证；Run-level orchestration 阻止 won/pending/failed 下的其他命令；不得提前大改 Board-level Flag API；零 required Safe 的关卡合法性由 Level Config / Board Validator 决定。
- 回滚方法：优先 revert `c4bda35dc5a1efc668cf8b26a3f0c9c36f8e86c1` 并推送；也可从其父 commit `e35293e759b22d8399ef5d4cdc0c72786e427cfa` 创建隔离分支/worktree，禁止 `reset --hard`。

### Stage 1 / Task S1-07 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`；接受统一当前脚下数字查询、结构化 available/unavailable 结果、合法 0 的明确表达及所有 phase 下的事实查询边界。
- 稳定恢复点：commit `6b10844a035b80ebbc6aaad7957223aebac598c5`，tree `c58935909167bb1da9a84f0637ba7e76efb046d3`。
- 统一查询：`getCurrentCellMineCount(run)` 仅在角色位于合法 explored Safe 时返回 `{ status: 'available', mineCount }`；waiting 返回 `{ status: 'unavailable' }`，合法数字 0 不与无数字混淆。
- 规则复用：查询直接调用 `countAdjacentMines`；Hidden、Revealed、Flagged Mine 均按真实 Mine 事实计数，Wrong Flag、Safe、Obstacle 不计数，中心格不参与。
- 生命周期与状态：pending/failed/won 不由 query 层按 phase 屏蔽；数字不缓存进 Cell、Board 或 Run State，查询无副作用。
- 自动证据：本地 architecture、TypeScript、Vitest 10 文件 139/139、production build 与 Playwright Chromium 全部 PASS；GitHub Actions Linux `Quality` run `33807509370` Success。
- 后续强制约束：Revive 特殊站雷位置必须返回 unavailable；不得削弱普通位置不变量；Scene/UI 只能消费统一 query；显示/隐藏是 presentation；Save/JSON 恢复必须运行时验证。
- 回滚方法：优先 revert `6b10844a035b80ebbc6aaad7957223aebac598c5` 并推送；也可从其父 commit `e3745f0398639ecabae453ed925ed082738ff10f` 创建隔离分支/worktree，禁止 `reset --hard`。

### Stage 1 / Task S1-08 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`；接受统一 Board runtime validation 边界、结构化机器错误、权威构造复用及策略层留空。
- 稳定恢复点：commit `a0d43c2347524cca161b5d6aa06bc782015ee296`，tree `6a724885127737544fa5d9580992656bd9a6ff9c`。
- 统一入口：`validateBoardInput(input: unknown)` 对外部 `{ dimensions, cells: CellFacts[] }` 做运行时结构验证；valid 返回已构造的 `BoardState`，invalid 返回 `BoardValidationIssue[]`。
- 错误模型：稳定 code 为 `invalid-input / invalid-dimensions / invalid-cell-count / invalid-cell / invalid-cell-state`，可携带 field/cellIndex，不包含最终用户 UX 文案。
- 权威复用：外部字段检查后逐格调用 `createCellState`，最终调用 `createBoard`；没有复制第二套 Cell/Board legality rules，也没有使用 `as BoardState` 绕过验证。
- 隔离性：Validator 不修改原 input；成功 Board 继续遵守复制/freeze 约束，不受原 input 后续 mutation 污染。
- 策略留空：未加入 mine/obstacle 比例、minimum safe/mine、全 Obstacle/零 required Safe 禁令、连通性、可解性、首击安全、教程规则、体验评分或防刷策略。
- 自动证据：本地 architecture、TypeScript、Vitest 11 文件 178/178、production build 与 Playwright Chromium 全部 PASS；GitHub Actions Linux `Quality` run `33809961319` Success。
- 后续强制约束：Save parser 显式映射并复用 Validator；Level/Generator 策略验证保持独立；机器诊断不混入 UX；完整 RunState 恢复验证留给 Stage 2。
- 回滚方法：优先 revert `a0d43c2347524cca161b5d6aa06bc782015ee296` 并推送；也可从其父 commit `fa1e1c0451e0b266ca7d0c61dc7ed7de6d0f3f4d` 创建隔离分支/worktree，禁止 `reset --hard`。

### Stage 1 / Task S1-09 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`；接受显式 RandomSource、固定 Mulberry32、uint32 seed、rejection-sampling `nextInt`、partial Fisher-Yates 与 candidate-order 重放合同。
- 稳定恢复点：commit `ecc217a1ab6248ab2a6b51dc299b3961cbfdd3b7`，tree `4eb65680f71746a7af36fb4e54c97e558dcc55e0`。
- 随机源：`createSeededRandomSource(seed)` 接受 `0..4294967295`；`RandomSource.nextInt(maxExclusive)` 显式注入，不调用 `Math.random()`，同 seed/同调用顺序可跨环境重放。
- Mine Placement：`selectMineCoordinates(candidates, mineCount, random)` 只做无重复坐标采样；0 与全选合法，候选不足不 clamp，输入不修改，输出冻结，不修改或生成 Board。
- 结构化拒绝：`invalid-mine-count / mine-count-exceeds-candidates / invalid-candidate / duplicate-candidate`；Random seed 与 maxExclusive 构造不变量使用明确 RangeError。
- 完整重放合同：算法、seed、映射、调用顺序、candidate 内容/顺序、placement、mineCount 任一变化都可能改变结果，未来必须版本化评估而非静默修改。
- Golden test：seed `123456789`、row-major `3×3`、mineCount `4` 固定得到 `(2,2), (0,0), (0,2), (1,2)`，是 Save/replay compatibility 哨兵。
- 自动证据：本地 architecture、TypeScript、Vitest 13 文件 216/216、production build 与 Playwright Chromium 全部 PASS；GitHub Actions Linux `Quality` run `33811343440` Success。
- Stage 2 决策留白：最终 Board/seed 保存策略、RNG/Generation version 及旧存档迁移必须在 Save schema Task 重新评估，本轮未提前冻结。
- 回滚方法：优先 revert `ecc217a1ab6248ab2a6b51dc299b3961cbfdd3b7` 并推送；也可从其父 commit `59988df770d742b53940f16177227e6de4495ddf` 创建隔离分支/worktree，禁止 `reset --hard`。

### Stage 1 / Task S1-10 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`；接受 `createInitialBoard(input)` 的纯组装职责、初始 Cell 事实、结构化冲突拒绝、稳定 row-major 输出及 S1-09 -> S1-10 小型组合测试。
- 稳定恢复点：commit `02b7bdef83de84c4eb2be9688d6aacd398539dd4`，tree `a307c69ff8c47c335145bb8819567d5218f02c9e`。
- 统一入口：`createInitialBoard(input)` 只把明确 dimensions、Obstacle coordinates 与已选择 Mine coordinates 组装为 `BoardState`；不选择 Mine、不生成 Obstacle、不调用 RNG。
- 初始事实：普通 Safe 为 unexplored/unflagged，Mine 为 hidden/unflagged，Obstacle 永远不是 Mine；初始 Board 不产生 explored Safe、Flag 或 Revealed Mine。
- 结构拒绝：invalid dimensions、Obstacle/Mine 越界、各自重复及 Mine/Obstacle overlap 均明确拒绝；不静默去重、忽略、移动或覆盖冲突坐标。
- 权威复用与顺序：逐格调用 `createCellState`，最终调用 `createBoard`；cells 固定为 row-major，输入坐标数组顺序不改变最终 Board facts，原输入及其后续 mutation 不污染 Board。
- 双路径边界：生成路径为 `strategy -> candidates -> S1-09 placement -> S1-10 assembly -> BoardState`；外部恢复路径为 `unknown external Board data -> S1-08 validator -> BoardState`。两者汇聚到同一权威 Board/Cell 模型，禁止建立第二套 GeneratedBoard/MineCell/ObstacleCell 模型。
- 策略留空：正式 Level 的 density、Obstacle ratio、首击安全、教程、奖励、difficulty、连通性与可解性仍属于后续独立策略层。
- 自动证据：本地 architecture、TypeScript、Vitest 14 文件 237/237、production build 与 Playwright Chromium 全部 PASS；GitHub Actions Linux `Quality` run `33813850082` Success。
- 回滚方法：优先 revert `02b7bdef83de84c4eb2be9688d6aacd398539dd4` 并推送；也可从其父 commit `cd4e729c579ad1d84c1bdcb8161ce543562fd79e` 创建隔离分支/worktree，禁止 `reset --hard`。

### Stage 1 / Task S1-11 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`；接受结论 `B — STAGE 1 NEEDS REMAINING TASKS`，并批准 S1-12 与 S1-13 两个最小剩余 Task。
- Recovery Test：PASS。仅凭当前 Git repository、正式控制文档、source、tests 与 Git history，可以恢复当前 Stage、S1-01 至 S1-10 完成状态、稳定 baseline、Stage boundary 与唯一 Next Action；无关键 `RECOVERY GAP`。
- 审计 baseline：commit `7da1bf369e62d12c99cb714372c9724fd5676f4e`；本 Task 未修改 source code 或 tests。
- 自动证据：审计期间 `npm run quality` PASS；architecture、TypeScript、Vitest 14 files 237/237、production build 与 Playwright Chromium 全部 PASS。
- 唯一 gameplay implementation gap：Board-level `setFlagged` 缺少 Run lifecycle gate，无法自行阻止 pending/failed/won Run 继续改变 Board；S1-12 以最小 Run-level command 修复该边界。
- Freeze evidence gap：当前缺少贯穿 Initial Board、waiting、Safe movement/exploration、number query、revisit、Flag protection、Hidden Mine/Failure 与 final-Safe/Victory 的完整 core lifecycle integration；S1-13 负责该证据与 Stage 1 Freeze Gate。
- 范围纪律：S1-12/S1-13 不授权 Save、Retry、Lucky、Revive、Detection、Airplane、Rewards、Inventory、Shop、Tutorial、Benben、Level progression、presentation/UI/animation/audio 或其他后续 Stage 功能。
- 架构纪律：无需且禁止为两个剩余 Task 引入 Command Bus、GameManager、DI、event bus 或通用 orchestration framework；`createRunState` 外部 Save runtime validation 留给 Stage 2。
- 已知观察：Phaser bundle >500 KB 继续保留为 observation，不是 Stage 1 blocker。
- 回滚方法：S1-11 为只读审计；状态收尾仅修改本文件，优先 revert 对应 documentation/status-only closeout commit，不执行 `reset --hard`。

### Stage 1 / Task S1-12 — PASS

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`；接受 `setRunFlagged(run, coordinate, desiredFlagged)` 为实际 gameplay 的 Run-level Flag 入口。
- 稳定恢复点：commit `dac0058c00d7fc225bd8a04f4274b09cea2cc0d7`，tree `6d7a7601817e7f0d44dc31b743bdac268fa4979f`。
- 生命周期门禁：仅 active Run 可以委托现有 `setFlagged`；pending-mine-encounter、failed、won 在 Board primitive 调用前结构化拒绝。
- 状态转换：只有 Board-level changed 产生新 RunState，并保留 `characterPosition`、`hasTakenStep` 与 active phase；rejected/unchanged 不携带伪造的新 Run。
- 玩法边界：Flag 不触发 Victory、Failure 或 Mine encounter，也不是 step；Cell legality 完全复用既有 Board primitive。
- 架构边界：Board-level `setFlagged` 保留为合法 core primitive；未来实际 gameplay/systems/Scene/UI 必须使用 Run-level command，且不引入通用 orchestration framework。
- 自动证据：本地 `npm run quality` PASS；architecture、TypeScript、Vitest 15 files 253/253、production build 与 Playwright Chromium 全部 PASS；GitHub Actions Linux `Quality` run `33817750530` Success。
- 回滚方法：优先 revert `dac0058c00d7fc225bd8a04f4274b09cea2cc0d7` 并推送；禁止 `reset --hard`。

### Stage 1 / Task S1-13 — PASS / FREEZE GATE

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS` 并接受最终结论 `A — READY TO FREEZE`。
- implementation baseline：commit `30c8087190fba0327201c2eeb8af45613f9dc6d7`；S1-13 对 `src/core` 零修改，仅新增 integration tests 与必要的测试收集/质量门禁配置。
- Integration layer：`tests/integration/stage-1-core-lifecycle.test.ts`；独立入口 `npm run test:integration`，且 `npm run quality` 强制依次执行 unit 与 integration，任一失败则总体失败。
- Failure lifecycle：Initial Board、waiting、Safe 原子探索、当前数字、revisit、Flag 锁与移除、Hidden Mine pending encounter、pending lifecycle gates、基础 Failure、failed lifecycle gates 全部闭环，无 UI/Scene/Phaser 依赖。
- Victory lifecycle：required Safe 逐个探索、错误 Flag 阻止探索、移除后最后 Safe 原子进入 won、Obstacle/Mine/Flag 不提供胜利贡献、won lifecycle gates 与 won 后事实 query 全部闭环。
- Deterministic composition：`createSeededRandomSource -> selectMineCoordinates -> createInitialBoard -> BoardState` 通过；seed `123456789` golden coordinates 保持 `(2,2), (0,0), (0,2), (1,2)`。
- Cross-module evidence：`on-board -> explored Safe`、pending/failed/won movement 与 Run-level Flag gates、统一 victory/number/mine truth、Revealed Mine 真实计数、不可变转换及统一 Board truth 均在 integration 层再次验证。
- 反向扫描：未发现 `Math.random`、global RNG、random sort、重复 neighborhood/victory/Cell legality、第二套 Board truth、Scene/UI gameplay rule、core 平台依赖、`as BoardState`、通用 orchestration framework 或 Stage 2+ feature leakage。
- Freeze test evidence：Unit 253/253、Integration 4/4、Total 257/257、architecture PASS、TypeScript PASS、production build PASS、Playwright PASS；GitHub Actions Linux `Quality` run `33819177341` Success。
- 回滚方法：优先 revert `30c8087190fba0327201c2eeb8af45613f9dc6d7` 并推送；Freeze closeout 文档使用独立 documentation/status-only commit 回滚，禁止 `reset --hard`。

### Stage 2 / Task S2-01 — PASS（只读设计）

- 人工验收：产品经理于 2026-09-04 明确确认 `PASS`；接受最终结论 `READY FOR STAGE 2 IMPLEMENTATION` 及 S2-02 至 S2-09 的最小 Task sequence。
- 设计基线：Stage 1 frozen repository baseline `156edeecc478be2013ac0f1e691293a747bbce82`；本 Task 未修改 source、tests、package configuration 或 `PROJECT_STATUS` implementation facts。
- Runtime/DTO 边界：Runtime authoritative state 不等于 serialized DTO；禁止直接 stringify runtime object 作为正式协议，禁止 parse 后以类型断言绕过运行时验证。Load 必须 validate/map/reconstruct 并复用 Stage 1 Board validator 与 Run constructors。
- Board/RNG 决策：Save v1 保存完整当前 Board facts；seed/RNG/generation version 仅为 provenance/compatibility metadata，不作为 F5 restore 的唯一依据。
- 生命周期语义：Refresh/reopen 恢复同一 Run；Restart/Retry 是未来新 attempt。两者入口必须分离，当前不实现 Restart/Retry。
- 持久化顺序：candidate authoritative aggregate -> persistence commit -> runtime publish -> presentation；写入失败不得先宣称成功。浏览器方向为双 slot + head commit，最后一个有效快照必须可恢复。
- 数据安全：坏存档非破坏性处理，不静默删除/覆盖；Stage 3/4 facts 只在真实 runtime model 出现后通过同一 versioned aggregate 扩展。
- Multi-tab：最小 single-writer/revision/session gate；明确不提供强事务/分布式锁保证，session identity 与 gameplay deterministic RNG 严格隔离。
- 自动证据：设计完成后本地 `npm run quality` PASS；architecture、TypeScript、Unit 253/253、Integration 4/4、production build 与 Playwright 全部 PASS。
- 回滚方法：S2-01 为只读设计；状态收尾仅修改本文件，优先 revert 对应 documentation/status-only closeout commit，禁止 `reset --hard`。

### Stage 2 / Task S2-02 — PASS

- 人工验收：产品经理于 2026-09-06 明确确认 `PASS`；接受 Save v1 DTO、纯显式 serialize/load mapping、严格 unknown-field policy 与 Stage 1 权威重建边界。
- implementation stable point：commit `8e99c41c34ad839d21ab62886c325802846667d3`。
- 公开边界：`serializeSaveDocumentV1(input)` 与 `validateAndLoadSaveDocumentV1(input: unknown)`；Runtime State 与 Save DTO 独立，Save v1 保存完整 Board authoritative facts snapshot。
- 加载链：`unknown -> strict DTO validation -> validateBoardInput -> createRunState -> authoritative runtime`；DTO 不得直接成为 `RunState` / `BoardState`，Board/Cell legality 继续由 Stage 1 权威 validator/constructors 控制。
- 语义合同：CharacterPosition、phase、encounter 显式验证和映射；`occurredOnFirstStep` 保存原事实；derived gameplay facts 不进入 Save；generation provenance 仅为 metadata，不参与 ordinary restore。
- 安全合同：unknown fields 严格拒绝；serialize/load 不共享可变引用；Stage 3/4 尚不存在的状态不加入 v1。
- 延后职责：JSON syntax parsing、storage、revision orchestration、version dispatch/migration 与 session 不属于 S2-02。
- 自动证据：Architecture PASS、TypeScript PASS、Unit 291/291、Integration 4/4、Total 295/295、production build 与 Playwright PASS；GitHub Actions Linux `Quality` run `33991133893` Success。
- 回滚方法：优先 revert `8e99c41c34ad839d21ab62886c325802846667d3` 并推送；状态收尾使用独立 documentation/status-only commit 回滚，禁止 `reset --hard`。

### Stage 2 / Task S2-03 — PASS

- 人工验收：产品经理于 2026-09-06 明确确认 `PASS`；接受最小 version dispatcher、结构化版本分类、v1 完整委托与无真实 migration 的边界。
- implementation stable point：commit `fd87d54a38b1e8412ab053d61d1e80949d05c9f7`。
- 公开边界：`CURRENT_SAVE_VERSION = 1`；`loadSaveDocument(input: unknown)` 在 JSON syntax parsing 后接收未知 JS value，只检查足以分类版本的最小事实。
- 分发合同：current v1 完整委托 `validateAndLoadSaveDocumentV1`；v1 Board/Run/phase/encounter/provenance/unknown-field validation 不在 dispatcher 复制。
- 结果合同：明确区分 loaded、missing version、invalid type/number、unsupported old/future version 与 invalid current-version document；v1 validation issues 原样保留。
- Migration 接缝：当前仅为显式版本分支，没有 v0 schema、真实 migration、registry、graph 或通用 migration framework。未来 migration 只允许 validated old DTO 到 current DTO 的纯转换，随后走 current full validation/reconstruction。
- 延后职责：JSON parsing、storage、revision/session orchestration 与 multi-tab 不属于 S2-03。
- 自动证据：Architecture PASS、TypeScript PASS、Unit 315/315、Integration 4/4、Total 319/319、production build 与 Playwright PASS；GitHub Actions Linux `Quality` run `33991965438` Success。
- 回滚方法：优先 revert `fd87d54a38b1e8412ab053d61d1e80949d05c9f7` 并推送；状态收尾使用独立 documentation/status-only commit 回滚，禁止 `reset --hard`。

### Stage 2 / Task S2-04 — PASS

- 人工验收：产品经理于 2026-09-06 明确确认 `PASS`；接受 opaque string storage boundary、固定 A/B slots、head/headBackup authority 与 crash-safe write/read protocol。
- implementation stable point：commit `88cb86a34b4c1bd5684f1251ad9448b977f5fee7`。
- Capability/adapter：`StringKeyValueStorage` 提供最小 read/write/remove string API；localStorage adapter 位于 `systems/persistence`，将 unavailable 与 get/set/remove exception 转成结构化 failure，不理解 gameplay 或 Save DTO。
- Storage layout：固定 namespaced A/B slot、head、headBackup；slot envelope 仅保存 storage format、slot、revision 与 opaque serialized payload。
- Commit authority：写 inactive slot并 read-back verify，保护旧 committed pointer 后写新 head；successful new-head write 是唯一 commit point，commit 后 backup update 为 best-effort。
- Recovery authority：有效 head 胜过另一 slot；head 无效才使用有效 backup；裸 slot 不因 revision 更高被提升。无法由 head/backup 证明 commit 时非破坏性返回 corruption/no-save/storage failure。
- Failure safety：inactive write/read-back/verification、backup/head write 与 storage exception 均结构化处理；失败的新 save 不破坏 last known committed snapshot；corruption 不自动删除或 reset。
- Revision 未决边界：S2-04 只验证 revision 格式，不验证 revision transition 或 stale-writer semantics。后续必须区分 `revision is structurally valid` 与 `this writer is allowed to commit the next revision`。
- 延后职责：Save DTO validation、JSON payload parsing、Runtime publish、revision progression、multi-tab conflict 与 gameplay 不属于 S2-04。
- 自动证据：Architecture PASS、TypeScript PASS、Unit 355/355、Integration 4/4、Total 359/359、production build 与 Playwright PASS；GitHub Actions Linux `Quality` run `33992963965` Success。
- 回滚方法：优先 revert `88cb86a34b4c1bd5684f1251ad9448b977f5fee7` 并推送；状态收尾使用独立 documentation/status-only commit 回滚，禁止 `reset --hard`。

### Stage 2 / Task S2-05 — PASS

- 人工验收：产品经理于 2026-09-06 明确确认 `PASS`；接受 candidate persistence boundary、persist-before-publish、JSON/load orchestration 与 backup recovery provenance 合同。
- implementation stable point：commit `e6b82fb831db87a24870c7fd39584dbf4c192359`。
- Commit API：`commitCandidateSaveV1(storage, candidate)` 组合 Save v1 serialization、JSON serialization 与 S2-04 crash-safe commit；只有 `committed` result 携带 candidate，使调用方获得合法 publish 路径，失败不携带 candidate。
- Runtime ownership：coordinator 不拥有、不替换 global Runtime，也不执行 movement、Flag、Victory/Failure 或其他 gameplay；Stage 1 Runtime 模型保持不变。
- Load API：`loadPersistedSave(storage)` 组合 committed snapshot、JSON parse、S2-03 version dispatch 与 S2-02 validation/reconstruction；明确区分 no-save、storage failure/corruption、malformed JSON、version failure、invalid current document、revision mismatch、normal load 与 backup recovery。
- Recovery correctness：backup 来源在成功结果中保真；storage-valid backup 的 payload 若 JSON 或 Save validation 失败，不得称为成功恢复，也不得继续提升裸 slot。
- Commit correctness：storage revision 与 SaveDocument revision 必须一致；post-commit backup update failure 保留 warning，但 successful new-head commit 仍有效。
- Revision 延后边界：`structurally valid revision != authorized next revision`；expected-current、next-revision progression、stale writer、writer ownership 与 multi-tab conflict 留给 S2-06，S2-05 未引入 session/lease。
- 自动证据：Architecture PASS、TypeScript PASS、Unit 364/364、Integration 15/15、Total 379/379、production build 与 Playwright PASS；GitHub Actions Linux `Quality` run `33993518314` Success。
- 回滚方法：优先 revert `e6b82fb831db87a24870c7fd39584dbf4c192359` 并推送；状态收尾使用独立 documentation/status-only commit 回滚，禁止 `reset --hard`。

### Stage 2 / Task S2-06 — PASS

- 人工验收：产品经理于 2026-09-06 明确确认 `PASS`；接受 best-effort single writer、writer lease、authoritative revision progression 与 guarded commit contracts。
- implementation stable point：commit `e1b3d161f7cb8e7211fdd8d3a2e73fc98bcfa2bb`。
- Session identity：生产 session/lease identity 使用独立 UUID capability，测试可注入固定 identity；不得调用或污染 Stage 1 deterministic RandomSource，且 session/lease 不进入 SaveDocument、Board 或 Run。
- Lease API：提供 inspect/acquire/renew/release；固定 namespaced lease key，使用可注入 clock；write 后必须 read-back verify；仅 matching live `sessionId + leaseToken` 可 renew/release，expiry 是 crash fallback。
- Revision gate：无 save 时只接受 expected null/candidate 0；已有 N 时只接受 expected N/candidate N+1；guarded commit 实际加载 committed save，拒绝 stale、same、lower、skipped revision 以及 corrupt/malformed/unsupported persistence。
- Ownership gate：revision 检查前验证 live ownership，并在调用 S2-05 前再次验证；第二次检查用于缩小检查到 commit 之间的普通 race window，但不被描述为原子锁。
- Persist-before-publish：guard failure 不调用 S2-05；underlying commit failure 沿用 S2-05 failure；只有最终 committed result 携带 candidate。Recovered backup 的 revision 可继续作为 authority，并在结果中保留 `head-backup` provenance。
- Race regression evidence：first guarded lease read 为 original session，第二次 read 前 deterministic hook 注入 racer，second verification 拒绝且旧 committed snapshot 保持；mutation sanity check 证明移除 second verification 时测试 FAIL，恢复 production 后 PASS，生产文件哈希恢复且 mutation 未提交。
- Concurrency limitation：localStorage 无 atomic CAS；当前只能提供 MVP best-effort ownership gate 与 stale-write rejection，不提供 race-free mutex、强事务或分布式锁。
- 自动证据：Architecture PASS、TypeScript PASS、Unit 385/385、Integration 16/16、Total 401/401、production build 与 Playwright PASS；GitHub Actions Linux `Quality` run `33997625427` Success。
- 回滚方法：优先 revert `e1b3d161f7cb8e7211fdd8d3a2e73fc98bcfa2bb` 并推送；状态收尾使用独立 documentation/status-only commit 回滚，禁止 `reset --hard`。

### Stage 2 / Task S2-07 — PASS

- 人工验收：产品经理于 2026-09-06 明确确认 `PASS`；接受 refresh/reopen exact-restore contracts 与 integration evidence。
- implementation stable point：commit `53cfc41fb7f6b38c94b31a7843c588d135456f4d`；本 Task production code changes `0`，未新增 production abstraction。
- Same-attempt restore：从 committed full Board snapshot 恢复同一 `runId`、`levelId` 与 revision；完整保留 Board/Cell facts、Flag、character position、`hasTakenStep`、phase、pending encounter/first-step snapshot 及 provenance，不重新推断或生成。
- No-regeneration evidence：restore 不调用 gameplay RNG、Mine Placement 或 Initial Board assembly；load 不写 snapshot/head、不 increment revision、不创建新 attempt；重建 Runtime 是新的 immutable authoritative object graph。
- Session/revision evidence：新 session 在旧 lease 活跃时只读且不能提交；lease expiry 后可 takeover，并从 restored revision 合法提交 `N -> N+1`；session identity 不进入 SaveDocument。
- Recovery/error evidence：backup 成功恢复保留 `recovered-from-backup`；malformed JSON、invalid v1、unsupported future version、unprovable corruption 与 no-save 保持不同结果，失败路径不 reset、不新建游戏、不覆盖旧数据。
- 自动证据：新增 Integration 9；Architecture PASS、TypeScript PASS、Unit 385/385、Integration 25/25、Total 410/410、production build 与 Playwright PASS；GitHub Actions Linux `Quality` run `33998506569` Success。
- 并发限制：localStorage 非原子 CAS limitation 不变；S2-06 仍只保证 best-effort single writer 与 stale-write rejection。
- 回滚方法：优先 revert `53cfc41fb7f6b38c94b31a7843c588d135456f4d` 并推送；状态收尾使用独立 documentation/status-only commit 回滚，禁止 `reset --hard`。

### Stage 2 / Task S2-08 — PASS

- 人工验收：产品经理于 2026-09-06 明确确认 `PASS`；接受 Restart/Retry new-attempt semantics、bounded generation policy、persist-before-publish 与并发失败边界。
- implementation stable point：commit `356fc477af8fed7b608c21e9c29a1dafb0aab095`。
- API/phase：`restartCurrentAttempt` 仅允许 active/pending；`retryFailedAttempt` 仅允许 failed，active/pending/won 均拒绝。Refresh/reopen 继续是 same attempt，Restart/Retry 才是显式 new attempt。
- Successful new attempt：same level/config/obstacles，new runId，revision N+1，实际 Mine set 必须不同；新 Run 为 waiting、未走步、active，且无上一 attempt 的 explored/Flag/Revealed Mine/pending facts。
- Generation：systems/policy 执行 uint32 seed progression，复用 Stage 1 frozen RNG/placement；逐次比较实际 Mine set。默认 bounded budget 4096；唯一布局与搜索耗尽均结构化失败且不 commit。4096 budget 不保证在所有理论可替代 configuration 中找到 alternate，但保证绝不接受相同布局。
- Persist-before-publish/concurrency：generation、runId、revision、ownership 或 storage 任一步失败时旧内存和旧 persisted snapshot 保持，结果不可 publish；stale tab 不能覆盖新 attempt。成功后 S2-07 reopen 只恢复新 runId、Board、revision。
- Mutation evidence：临时绕过 previous-layout rejection 后 deterministic collision test FAIL；恢复 production 后 PASS，临时 mutation 未提交。
- 自动证据：Architecture PASS、TypeScript PASS、Unit 385/385、Integration 34/34、Total 419/419、production build 与 Playwright PASS；GitHub Actions Linux `Quality` run `34000030504` Success。
- Future boundary：attempt-local rewards、Lucky/run-local facts、item usage 与 assistance 后续接入同一 boundary；当前未新增 Reward/Item/Account 或 Stage 3/4 Save facts。
- 回滚方法：优先 revert `356fc477af8fed7b608c21e9c29a1dafb0aab095` 并推送；状态收尾使用独立 documentation/status-only commit 回滚，禁止 `reset --hard`。

### Stage 2 / Task S2-09 — PASS / STAGE 2 FREEZE GATE

- 人工验收：产品经理于 2026-09-06 明确确认 `PASS` 与 `READY FOR STAGE 2 FREEZE`。
- Freeze Candidate / implementation evidence：commit `c549ef847b8a85f0a143772c15228d9283dfa915`；production code changes `0`；新增 4 个 Stage 2 freeze integration tests。
- 自动证据：Architecture、TypeScript、production build、Playwright 全部 PASS；Unit 385/385、Integration 38/38、Total 423/423 PASS；GitHub Actions Linux `Quality` run `34001125054` Success。
- Recovery Test：PASS。仅依据 repository、控制文档、`PROJECT_STATUS`、tests 与 Git history，可以恢复 Stage 0/1/2 状态、Stage 2 authority chain、兼容合同、限制、未来 persistence obligations 与唯一 Next Action。
- Stage 2 frozen repository baseline：本次 Stage 2 Freeze closeout documentation/status-only commit；同时保留 `c549ef847b8a85f0a143772c15228d9283dfa915` 作为 S2-09 Freeze Candidate。

### Stage 2 Frozen Authority Chain

`Runtime authoritative state -> Save v1 DTO -> JSON serialization -> version dispatcher -> crash-safe A/B snapshot storage -> persistence coordinator -> writer lease + revision gate -> guarded commit -> committed persisted authority -> validation/reconstruction -> authoritative Runtime`

- 任何未来 persistence feature 必须接入该权威链，不得建立第二套 gameplay persistence authority、Save system 或绕过 validation/reconstruction 的恢复路径。

### Stage 2 Frozen Compatibility Contracts

- Runtime State 不等于 Serialized DTO；Save v1 保存完整 authoritative Board snapshot，Board row-major 顺序属于兼容合同。
- SaveDocument revision 属于 persisted authority：fresh save revision 固定为 `0`；已有 revision `N` 只允许提交 `N + 1`。
- `saveVersion`、`rngVersion` 与 `generationVersion` 彼此独立；Stage 1 deterministic RNG golden behavior、candidate ordering 与 generation compatibility 不得静默修改。
- crash-safe storage commit point 是 successful new-head write；post-commit backup maintenance 失败不撤销已经完成的 commit。
- revision 更高的裸 slot 不代表 authority；backup recovery 必须由可证明的 committed pointer 授权。
- storage recovery 与 payload semantic validation 是不同层；corrupt、invalid 或 unsupported persistence 不等于 no-save，且不得自动 reset、delete、overwrite 或生成新游戏。
- load/reopen 不执行 gameplay write、不递增 revision、不重新生成 Board；Refresh/reopen 是 same attempt。
- Restart/Retry 是 new attempt；成功结果必须保持同一 `levelId`，产生 new `runId`、实际不同 Mine layout 与 revision `N + 1`。
- 仅 seed 变化不能证明 Mine layout 变化；same Mine layout 永远不得接受。`no-alternative-mine-layout` 与 `generation-search-exhausted` 均为安全失败。
- new-attempt generation 使用 deterministic bounded search；任一 generation、identity、revision、ownership 或 storage failure 都必须保留旧 authority。
- persist-before-publish：只有 persistence commit 成功后的 candidate 才可成为 runtime/visual authority；失败结果不携带 publish-capable candidate。
- writer lease 是 persistence coordination metadata，不进入 SaveDocument；session identity 与 gameplay attempt identity、gameplay RNG 相互独立。
- localStorage lease 仅提供 best-effort coordination 与 stale-write rejection，不是 atomic CAS；第二次 ownership verification 只缩小 race window，不提供绝对 mutex。

### Stage 2 Frozen Limitations

- localStorage 没有 atomic CAS，也不提供 database-level mutual exclusion。
- 默认 4096 次 generation search budget 可能在理论存在 alternative layout 时安全耗尽；此时明确失败，不违反“新 attempt 雷图必须不同”的合同。
- Save v1 当前没有真实 migration history；未来 schema 演进必须显式处理 version compatibility 与 migration。
- Phaser production bundle 超过 Vite 500 KB warning threshold，继续仅作为 observation，不是 Stage 2 blocker。

### Future Persistence Obligations

- Stage 3/4 未来真实的 inventory、item consumption/per-run caps、Lucky、Revive、Detection、Airplane、rewards/reward claims、coins/account facts、Benben assistance、tutorial 与 skins 状态，必须扩展同一个 versioned persistence aggregate，不得建立第二套 Save system。
- 每次扩展必须作出明确 schema/version compatibility decision，继续执行 persist-before-publish 与 refresh exact restore，并正确区分 Restart/Retry 的 run-local facts 和 account-persistent facts。
- 涉及上述扩展时必须重新运行完整 Stage 2 persistence regression suite。

### Stage 2 Freeze Change Control

- 修改 Save v1 interpretation、persistence authority chain、A/B snapshot format、commit point、revision/lease ownership semantics、refresh/reopen、Restart/Retry、RNG/generation compatibility 或 corruption recovery policy，均属于 frozen-boundary change。
- 未来确需修改时，必须显式记录 reason、affected frozen contract、compatibility impact、migration/version requirement 与 regression plan；不得静默修改。

## 用户现在要做什么

把下面指令交给将在本机执行开发的 AI：

```text
请读取 AGENTS、Specification、Protocol、Product Manager Operation Manual、最新 PROJECT_STATUS、docs/11、docs/19–22、Gate A reference-manifest.json、src/assets/GATE_B_HANDOFF.md 和已确认路线书。上方保留 PR #90/G1–G9 技术证据与原产品 FAILED 记录。Gate A 三屏方向和窄幅冻结已通过，归档 PNG 的批准范围为设计参考。Gate B 已经由 #95–97 完成工程集成，Elio 于 2026-12-06 明确授予产品 PASS。按上方 VERIFIED/REPORTED 区分证据，恢复 Gate B 稳定实现点和全部剩余交付。状态同步门禁通过后，唯一下一行动为 Gate B 后剩余 Desktop Presentation Redesign Implementation（docs/22 §8.4），由后续任务执行。最终 Stage 5 产品验收仍未通过，S5-09 NOT CLOSED，Stage 5 IN PROGRESS，Stage 6/7 LOCKED。保留 Save v4、冻结玩法和 FR-021 的独立精修义务。
```

## 阶段看板

| Stage | 名称 | 状态 | 进入条件 |
|---|---|---|---|
| 0 | 工程骨架 | FROZEN / PASS（S0-01 至 S0-07） | 控制文档冻结 |
| 1 | 核心棋盘 | FROZEN / PASS（S1-01 至 S1-13） | Stage 0 PASS |
| 2 | State + Save | FROZEN / PASS（S2-01 至 S2-09） | Stage 1 FROZEN / PASS |
| 3 | 四大道具 | FROZEN / PASS；annotated `stage-3-frozen` 已验证 | Stage 2 FROZEN / PASS |
| 4 | 关卡/奖励/商店/笨笨 | FROZEN / PASS；annotated `stage-4-frozen` 已验证；S4-09 PASS/CLOSED；当时 Save v3 writer ACTIVE，现由 S5-04 的 v4 writer 接替 | Stage 3 FROZEN / PASS |
| 5 | 表现层 | IN PROGRESS — S5-01 至 S5-08 历史工程 PASS / CLOSED；S5-09 NOT CLOSED，最终产品验收仍待通过，Formal Closeout BLOCKED；Save v4 ACTIVE | Gate A visual PASS / 窄幅 Design FROZEN；Gate B 工程集成完成 / Elio 产品 PASS；剩余重制见唯一下一行动 |
| 6 | 皮肤框架/中英/移动端 | LOCKED | Stage 5 PASS |
| 7 | RC/约 20 关/部署 | LOCKED | Stage 6 PASS |

## 已知未决

- Windows 10 不在 Playwright 当前官方原生支持矩阵内；本地测试已实测可用，但正式 E2E 结果以 GitHub Actions Linux 为准。
- Phaser 3 基线 bundle 当前超过 Vite 500 KB chunk 提示阈值；属于性能观察项，不在 Stage 0 无数据优化。
- Stage 2 的 S2-01 至 S2-09 已全部 PASS 并 FROZEN；不得重新执行。未来奖励、道具与援助的持久化扩展必须遵守 Stage 2 Frozen contracts，防止刷新/恢复复制，并不得建立第二套 persistence authority。
- localStorage 不提供 atomic CAS；S2-06 的 best-effort lease 与两次 ownership verification 不能消除所有精确并发 race。若未来实测不足，必须单独评估更强协调机制，不得把当前实现描述为强事务或绝对互斥。
- Reward farming/反自动化继续保留于 Future Requirements Registry；在出现真实经济破坏证据前不提前实现复杂防刷系统。
- 游戏正式名称与域名未定。
- S5-03 四种 Shop Item 的当前 MVP 价格已冻结为 1/2/4/8 coin；其他未冻结的后续关卡平衡（例如 level-002+ 的 Reward/难度参数、障碍比例最终值）等待可玩原型数据；不得把已冻结的 `level-001` Reward 配置或 Benben global 阈值重新标为待定。
- 原 Stage 5 视觉/音频拒绝记录见 docs/21。Gate B 产品 PASS 后，正式旗帜、公开标记、四种 Item 图标、真实舒适且获授权的音乐/音效与其他剩余交付依 docs/22 §§5–8 保留；FR-021 的同等级精修另行验收。高质量 AI 占位可用，资产来源、许可证、署名和实际品质须按交付审查；支出须事先批准。
- 目标浏览器最低版本等待 Stage 0/6 兼容性审查。
- 流程改进候选：现行“同一 Bug 两次修复未通过即 STOP”可能需要区分“未知根因下的连续试错”与“根因已明确的直接连锁修复”；在正式审查并修改 Protocol 前继续严格遵守现行规则，本次不修改 Protocol。

## 状态更新规则

每次只能更新当前 Task。只有自动测试通过且产品经理人工验收 PASS，才可将任务改为 PASS。更新后必须写明：证据、稳定 commit/tag、回滚点、下一项唯一行动。
