# 码迹

码迹是一套面向编程学习过程的智能反馈系统。学生可以在同一道题上反复试验，回看代码改动与运行结果。教师根据学生的答案和实验记录给出反馈，管理员维护课程、任课关系和专业名册。

[打开码迹](https://allnightsz.github.io/maji-learning-lab/) · [学生端](https://allnightsz.github.io/maji-learning-lab/#student) · [教师端](https://allnightsz.github.io/maji-learning-lab/#teacher) · [管理端](https://allnightsz.github.io/maji-learning-lab/#admin)

## 体验一次从实验到批改的过程

1. 在[质检告警阈值实验](https://allnightsz.github.io/maji-learning-lab/#lab)中分别选择 0.50 和 0.70，每次点击“记录本次运行”。查看 P03 和 P04 的判定变化。
2. 点“写实验报告”，引用最近两次记录，写下更倾向于哪个阈值及理由，提交作业。
3. 切换至教师端，打开“体验学生”的提交，录入分数和评语。回到学生端，在“最新批改”查看反馈。
4. 在管理端按专业筛选学生，或在“课程管理”调整任课教师。切回学生端可核对课程信息。

## 继续探索

- [作品展览](https://allnightsz.github.io/maji-learning-lab/#student/gallery)有三个可操作的作品。给巡检机器人增减障碍，观察 A* 搜索怎样改变路线。也可以更换消息源，或者调节两家门店的销售额。每次观察都能存入学习记录。
- [实验库](https://allnightsz.github.io/maji-learning-lab/#student/explore)支持按课程和知识点搜索。点星标可以收藏常用实验。
- [随堂挑战](https://allnightsz.github.io/maji-learning-lab/#student/challenge)覆盖五门课程。每道题都附了解析和实验入口，答错后可以单独订正。
- [学习社区](https://allnightsz.github.io/maji-learning-lab/#student/forum)支持按课程发帖和回复。切换到教师端可以发布课堂公告，管理端可以置顶或隐藏讨论。

## 三端分别能做什么

| 角色 | 公开体验 |
| --- | --- |
| 学生 | 进入 5 门课的 23 个实验，修改示例、核对运行结果、保存笔记、提交作业、导出学习记录 |
| 教师 | 按课程查看作业、发布新题、筛选提交、打分、写评语，按分数段回看答卷和导出成绩 |
| 管理员 | 查看 3 个专业的 36 名示例学生，调整专业、任课关系，对比实验与作业数量、查看专业参与情况、导出名册 |

公开网页无需登录。三端在同一浏览器中共用一份示例数据，作业、批改与笔记不会传给真实用户。点击导航旁的“示例数据”可以查看说明并恢复初始数据。阈值实验记录可独立导出为 CSV。

## 完整课堂系统

GitHub Pages 运行的是仓库的 `docs/` 目录。完整课堂系统另有 Vue 前端、Java 服务端、MariaDB 数据库和 Redis 会话服务，支持真实账号登录、多人协作与可选的 AI 伴学。安装方法和所需课程附件见[运行与制作说明](运行与制作说明.md)。公开仓库不包含工作数据库、真实账号凭据及模型密钥。
