# CalendarZ

![翻译](img/translate.svg) [English](README.md) · **简体中文**

CalendarZ 是一款 Obsidian 可视化日历插件，可用热力图和点图追踪每日笔记。

CalendarZ 的灵感来自 [Obsidian Calendar](https://github.com/liamcain/obsidian-calendar-plugin)。

## 功能

### 笔记统计可视化

![日历显示模式](img/display.png)

- **热力图**：用不同深浅的颜色显示每天的笔记数量或总字数。
- **点图**：用圆点显示笔记数量或字数，可设置每个点代表的数量。
- **无**：仅显示日历和日期导航。

### 日期识别

- **YAML 前置元数据**：从指定的笔记属性中读取日期。
- **文件名中的日期**：按设定的格式从文件名提取日期。
- **同时统计**：同时使用前置元数据和文件名中的日期。

### 周期笔记

- **日记**：点击日期，打开或创建当天的日记。
- **周记**：启用周记后，点击周数，打开或创建对应的周记。
- **月记**：启用月记后，点击日历标题中的月份，打开或创建对应的月记。
- **年记**：启用年记后，点击日历标题中的年份，打开或创建对应的年记。
- **自定义命名和位置**：按笔记类型配置文件名格式（如 `YYYY-[W]WW`、`YYYY-MM`、`YYYY`）、模板和存放文件夹。
- **创建前确认**：可在创建笔记前显示确认提示。

### 待办事项

日历标记会显示哪些日期有未完成或已完成的待办事项，也可以隐藏已完成的待办标记。

### 统计和显示选项

- 按每天的笔记数量或总字数统计。
- 将一周的起始日设为星期日或星期一。
- 将月份显示为数字、简称或全称，并调整年月的排列顺序。
- 从统计中排除指定文件夹。
- 在日历左侧显示周数。

## 安装

CalendarZ 适用于桌面版 Obsidian 1.12.3 或更高版本。

在 Obsidian 中打开 **设置 → 第三方插件 → 浏览**，搜索 **CalendarZ**，选择 **安装**，然后选择 **启用**。 [Obsidian 社区目录中的 CalendarZ](https://community.obsidian.md/plugins/calendarz)

## 使用

- 打开 **设置 → CalendarZ**，在 **打开日历视图** 一项中选择 **打开**。
- 在命令面板（`Ctrl/Cmd + P`）中运行 **CalendarZ: 打开 CalendarZ 视图**。命令名称随插件语言变化。

## 支持的语言

- **English**（en-US）
- **简体中文**（zh-CN）
- **Português Brasileiro**（pt-BR）

## 参与贡献

欢迎提交 Issue 和 Pull Request。开发环境和测试步骤见[贡献指南（英文）](CONTRIBUTING.md)。

## 致谢

- 感谢 [liamcain](https://github.com/liamcain) 开发的 [Obsidian Calendar](https://github.com/liamcain/obsidian-calendar-plugin)。
- 感谢所有参与改进 CalendarZ 的贡献者。

如果 CalendarZ 对你有帮助，欢迎为项目点亮一颗星。
