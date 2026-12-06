# CalendarZ

![Translation](img/translate.svg) **English** · [简体中文](README.zh-CN.md)

**See your writing activity and open your notes from one Obsidian calendar.** Spot busy days with dots or a heatmap, check which days still have open tasks, and jump to the daily, weekly, monthly, or yearly note you need.

![CalendarZ showing the same month in calendar-only, dots, and heatmap modes](img/display.png)

## Quick start

CalendarZ runs on desktop Obsidian 1.12.3 or later.

1. Go to **Settings → Community plugins → Browse**, search for **CalendarZ**, then select **Install** and **Enable**. [Open CalendarZ in the Community directory](https://community.obsidian.md/plugins/calendarz)
2. In the command palette, run **CalendarZ: Open CalendarZ view**. You can also go to **Settings → CalendarZ** and select **Open** next to **Open calendar view**.
3. In **Settings → CalendarZ**, choose a **Display mode** and a **Date source** to match how you organize your notes.

## Choose a calendar view

| Display mode | What you’ll see |
| --- | --- |
| **None** | A calendar for navigating by date, with note statistics hidden. |
| **Dots** | Dots on each date. Set how many notes or words each dot represents. |
| **Heatmap** | Shading that gets stronger as the note count or word count increases. |

Count notes by a date in their YAML properties, by a date in their filename, or by both. For example, if your notes already have a `created` property, use it as the date field. You can exclude folders from the counts.

Task markers show whether a date still has open tasks. You can hide markers on dates where all tasks are complete.

## Open or create a note

- **Daily** — Click a date after enabling Obsidian’s **Daily notes** core plugin.
- **Weekly** — Enable weekly notes and **Show week numbers**, then click a week number.
- **Monthly or yearly** — Enable the corresponding note type, then click the month or year in the calendar header.

Configure folders, templates, and filename formats such as `YYYY-[W]WW` for weekly notes, `YYYY-MM` for monthly notes, and `YYYY` for yearly notes. You can also ask CalendarZ to confirm before creating a note.

The calendar can start on Sunday or Monday. You can adjust the month format, the order of the month and year, and whether week numbers are shown.

## Contributing

Issues and pull requests are welcome. See the [contributing guide](CONTRIBUTING.md) for setup and testing.

Thanks to [liamcain’s Obsidian Calendar](https://github.com/liamcain/obsidian-calendar-plugin) for the inspiration and to everyone who has contributed to CalendarZ.
