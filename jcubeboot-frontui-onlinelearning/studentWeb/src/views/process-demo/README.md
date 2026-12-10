# Process Demo 独立演示模块

这个文件夹是“点击按钮生成个人介绍卡片”过程闭环的前端独立演示模块。它不依赖后端接口、不依赖数据库，四个页面统一读取 `processDemoData.js` 中的固定演示数据。

## 包含文件

- `ProcessDemoRecords.vue`：过程记录页 / 证据链视角，展示 19 步时间线、当前步骤证据、代码快照对比、错误概览和调试路径。
- `ProcessDemoReplay.vue`：编程过程回放页，支持上一步、下一步、播放，并展示左右代码差异。
- `ProcessDemoAnalysis.vue`：过程分析页，展示行为路径图、行为分布图、关键错误、调试链路和能力标签。
- `ProcessDemoReport.vue`：学习报告 / 反馈报告页，展示过程评分、学习画像、关键问题、反馈建议和阶段节奏。
- `processDemoData.js`：静态演示数据，包含 19 步行为时间线、两个错误节点、代码快照、调试链路、分析指标和报告内容。
- `processDemoRoutes.js`：独立路由配置。
- `processDemoStyle.css`：模块页面样式。
- `README.md`：集成说明。

## 老师需要复制哪些文件

直接复制整个文件夹即可：

```text
frontend/src/process-demo/
```

目标系统需要已有这些基础依赖：

- Vue 3
- Vue Router
- Element Plus
- ECharts

如果目标系统已经使用 Element Plus 和 ECharts，一般不需要额外处理。

## router/index.js 需要添加的路由

方式一：直接引入模块路由。

```js
import processDemoRoutes from '../process-demo/processDemoRoutes'

const routes = [
  // 原有路由...
  ...processDemoRoutes
]
```

方式二：手动复制路由配置。

```js
{
  path: '/process-demo/records',
  name: 'ProcessDemoRecords',
  component: () => import('../process-demo/ProcessDemoRecords.vue')
},
{
  path: '/process-demo/replay',
  name: 'ProcessDemoReplay',
  component: () => import('../process-demo/ProcessDemoReplay.vue')
},
{
  path: '/process-demo/analysis',
  name: 'ProcessDemoAnalysis',
  component: () => import('../process-demo/ProcessDemoAnalysis.vue')
},
{
  path: '/process-demo/report',
  name: 'ProcessDemoReport',
  component: () => import('../process-demo/ProcessDemoReport.vue')
}
```

## 按钮跳转地址

如果老师只想加一个入口按钮，跳转到：

```text
/process-demo/records
```

Vue Router 示例：

```vue
<el-button type="primary" @click="$router.push('/process-demo/records')">
  查看过程闭环演示
</el-button>
```

普通链接示例：

```html
<a href="/process-demo/records">查看过程闭环演示</a>
```

## 页面之间的跳转

模块内部页面已经包含跳转按钮：

- `/process-demo/records`
- `/process-demo/replay`
- `/process-demo/analysis`
- `/process-demo/report`

这些页面互相跳转时不需要后端参数。

## 静态数据说明

`processDemoData.js` 中固定保留：

- 19 步行为时间线
- 两个错误节点：
  - `dom_ready_error`：DOM 加载时机错误
  - `event_binding_error`：事件绑定错误
- 每一步的 `codeSnapshot`
- 上一步和当前步骤的代码差异
- 调试解决链路
- 过程分析图表数据
- 学习报告和反馈建议

如果要替换成其他题目，只需要改 `processDemoData.js`，页面结构不需要改。
