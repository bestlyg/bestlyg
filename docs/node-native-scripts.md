# Node.js 原生 TypeScript 脚本

仓库使用 Node.js 24.22.1。原生执行只移除类型，不读取 tsconfig；运行时相对导入必须带扩展名，类型导入使用 `import type`。装饰器、运行时 namespace、enum 和构造器参数属性仍需要编译工具。

| 原有脚本                                                                                           | 运行方式与检查结果                                                                                                                                                                                                    |
| -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `scripts/typecheck.mts`                                                                            | `pnpm typecheck`，由 Node 直接运行。                                                                                                                                                                                  |
| `packages/server/scripts/create-problem.ts`、`create-ledger.ts`、`create-xuan.ts`、`get-ledger.ts` | 用 `node scripts/<name>.ts` 运行；三个 `create:*` 命令已改用 Node。补齐相对导入扩展名、类型导入和 `import.meta.dirname`；题目脚本直接导入 LeetCode 纯工具文件，避免加载 Nest 装饰器模块。                             |
| `packages/server/scripts/utils.ts`、`problem.ts`                                                   | 供上述脚本原生导入。业务脚本仍需要有效配置和服务端；`problem.ts` 还需要同目录的 `code` 文件。                                                                                                                         |
| `packages/e2e/src/cli.ts`                                                                          | `pnpm e2e`、`pnpm e2e:list`、`pnpm e2e:run` 均由 Node 运行。CLI、配置及其依赖的相对导入带 `.ts`；构建声明时通过 `rewriteRelativeImportExtensions` 转回 JavaScript 扩展名。浏览器测试仍交给 Rstest / Playwright 执行。 |
| `packages/npm/xidl/packages/playground/src/index.ts`                                               | `pnpm --filter @xidl/playground start`，由 Node 直接执行生成器；现有生成测试也使用原生 Node 子进程。                                                                                                                  |
| `packages/client/scripts/compress-assets.ts`                                                       | 可由 Node 原生导入；作为 Vite 插件，压缩操作仍由构建生命周期触发。                                                                                                                                                    |
| `scripts/rslib-config.ts`、`scripts/rstest-config.ts`                                              | 可由 Node 原生导入；它们导出配置工厂，不是独立的构建或测试命令。                                                                                                                                                      |
| `packages/shared/core-shared/scripts/playground.ts`                                                | 暂不可运行：依赖的 `@bestlyg/core-shared/idl/client` 和 `/idl/server` 模块当前不存在。需要先恢复或重新生成匹配的 IDL API，再检查生成代码的运行时语法。                                                                |

`create-ledger.ts` 和 `create-xuan.ts` 依赖被 Git 忽略的 `packages/server/temp/ledger.ts`、`xuan.ts`。这些文件需要本地准备；其中的工具导入应写成 `../scripts/utils.ts`。更换运行方式不会创建这些业务数据文件。

`tsconfig.scripts.json` 使用 NodeNext、`erasableSyntaxOnly` 和 `verbatimModuleSyntax` 检查独立脚本及其依赖。根 tsconfig 和客户端 Node 配置也检查辅助模块是否只使用可擦除语法。Vite、Rslib、Rstest 的配置入口，以及使用装饰器或构造器参数属性的应用、测试源码，仍由对应工具加载和编译。

`include` 按目录使用通配符，新增脚本无需逐个登记。`exclude` 排除依赖、产物、测试文件、由根配置检查的 Rslib 配置，以及缺失 IDL 依赖的旧 `core-shared/scripts/playground.ts`。
