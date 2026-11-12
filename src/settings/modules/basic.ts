import type { PluginLike } from "../../core/types";
import type { MonthFormat, TitleFormat, WeekStart } from "../../core/types";
import { SettingGroup } from "../ui/SettingGroup";
import type { SettingsTarget } from "../ui/SettingGroup";
import { DropdownSettingRenderer, ToggleSettingRenderer } from "../ui/SettingRenderer";
import { createSettingHandler, ts, topt, getSectionTitle } from "../settingUtils";

/**
 * Renders basic settings (month format, title format, week start).
 * @param target - Settings destination
 * @param plugin - Plugin instance
 */
export function renderBasicSettings(target: SettingsTarget, plugin: PluginLike): void {
	const group = new SettingGroup(target, getSectionTitle(plugin, "basic"));

	// Month format setting
	const monthFormatRenderer = new DropdownSettingRenderer<MonthFormat>(plugin, {
		numeric: topt(plugin, "monthFormat", "numeric"),
		short: topt(plugin, "monthFormat", "short"),
		long: topt(plugin, "monthFormat", "long"),
	});
	const handleMonthFormatChange = createSettingHandler({ plugin, settingKey: "monthFormat" });
	monthFormatRenderer.render(group, {
		name: ts(plugin, "monthFormat", "name"),
		description: ts(plugin, "monthFormat", "description"),
		value: plugin.settings.monthFormat,
		onChange: handleMonthFormatChange,
	});

	// Title format setting
	const titleFormatRenderer = new DropdownSettingRenderer<TitleFormat>(plugin, {
		yearMonth: topt(plugin, "titleFormat", "yearMonth"),
		monthYear: topt(plugin, "titleFormat", "monthYear"),
	});
	const handleTitleFormatChange = createSettingHandler({ plugin, settingKey: "titleFormat" });
	titleFormatRenderer.render(group, {
		name: ts(plugin, "titleFormat", "name"),
		description: ts(plugin, "titleFormat", "description"),
		value: plugin.settings.titleFormat,
		onChange: handleTitleFormatChange,
	});

	// Week start setting
	const weekStartRenderer = new DropdownSettingRenderer<WeekStart>(plugin, {
		sunday: topt(plugin, "weekStart", "sunday"),
		monday: topt(plugin, "weekStart", "monday"),
	});
	const handleWeekStartChange = createSettingHandler({ plugin, settingKey: "weekStart" });
	weekStartRenderer.render(group, {
		name: ts(plugin, "weekStart", "name"),
		description: ts(plugin, "weekStart", "description"),
		value: plugin.settings.weekStart,
		onChange: handleWeekStartChange,
	});

	// Show week number setting
	const showWeekNumberRenderer = new ToggleSettingRenderer(plugin);
	const handleShowWeekNumberChange = createSettingHandler({ plugin, settingKey: "showWeekNumber" });
	showWeekNumberRenderer.render(group, {
		name: ts(plugin, "showWeekNumber", "name"),
		description: ts(plugin, "showWeekNumber", "description"),
		value: plugin.settings.showWeekNumber,
		onChange: handleShowWeekNumberChange,
	});

	// Hide completed todos setting
	const hideCompletedTodosRenderer = new ToggleSettingRenderer(plugin);
	const handleHideCompletedTodosChange = createSettingHandler({ plugin, settingKey: "hideCompletedTodos" });
	hideCompletedTodosRenderer.render(group, {
		name: ts(plugin, "hideCompletedTodos", "name"),
		description: ts(plugin, "hideCompletedTodos", "description"),
		value: plugin.settings.hideCompletedTodos,
		onChange: handleHideCompletedTodosChange,
	});
}
