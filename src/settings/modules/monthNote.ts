import type { PluginLike } from "../../core/types";
import { SettingGroup } from "../ui/SettingGroup";
import type { SettingsTarget } from "../ui/SettingGroup";
import { ToggleSettingRenderer, TextSettingRenderer } from "../ui/SettingRenderer";
import { createSettingHandler, ts, getSectionTitle } from "../settingUtils";

/**
 * Renders month note settings.
 * @param target - Settings destination
 * @param plugin - Plugin instance
 */
export function renderMonthNoteSettings(target: SettingsTarget, plugin: PluginLike): void {
	const group = new SettingGroup(target, getSectionTitle(plugin, "monthNote"));

	// Month note enabled setting
	const monthNoteEnabledRenderer = new ToggleSettingRenderer(plugin);
	const handleMonthNoteEnabledChange = createSettingHandler({ plugin, settingKey: "monthNoteEnabled" });
	monthNoteEnabledRenderer.render(group, {
		name: ts(plugin, "monthNoteEnabled", "name"),
		description: ts(plugin, "monthNoteEnabled", "description"),
		value: plugin.settings.monthNoteEnabled,
		onChange: handleMonthNoteEnabledChange,
	});

	// Month note template setting
	const monthNoteTemplateRenderer = new TextSettingRenderer(plugin, "templates/Monthly.md");
	const handleMonthNoteTemplateChange = createSettingHandler({ plugin, settingKey: "monthNoteTemplate" });
	monthNoteTemplateRenderer.render(group, {
		name: ts(plugin, "monthNoteTemplate", "name"),
		description: ts(plugin, "monthNoteTemplate", "description"),
		value: plugin.settings.monthNoteTemplate,
		onChange: handleMonthNoteTemplateChange,
	});

	// Month note folder setting
	const monthNoteFolderRenderer = new TextSettingRenderer(plugin, "Monthly");
	const handleMonthNoteFolderChange = createSettingHandler({ plugin, settingKey: "monthNoteFolder" });
	monthNoteFolderRenderer.render(group, {
		name: ts(plugin, "monthNoteFolder", "name"),
		description: ts(plugin, "monthNoteFolder", "description"),
		value: plugin.settings.monthNoteFolder,
		onChange: handleMonthNoteFolderChange,
	});

	// Month note format setting
	const monthNoteFormatRenderer = new TextSettingRenderer(plugin, "YYYY-MM");
	const handleMonthNoteFormatChange = createSettingHandler({ plugin, settingKey: "monthNoteFormat" });
	monthNoteFormatRenderer.render(group, {
		name: ts(plugin, "monthNoteFormat", "name"),
		description: ts(plugin, "monthNoteFormat", "description"),
		value: plugin.settings.monthNoteFormat,
		onChange: handleMonthNoteFormatChange,
	});
}
