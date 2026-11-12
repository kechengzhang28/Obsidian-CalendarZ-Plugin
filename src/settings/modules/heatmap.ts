import type { PluginLike } from "../../core/types";
import { SettingGroup } from "../ui/SettingGroup";
import type { SettingsTarget } from "../ui/SettingGroup";
import { SliderSettingRenderer, NumberSettingRenderer, ToggleSettingRenderer } from "../ui/SettingRenderer";
import { createSettingHandler, ts, getSectionTitle } from "../settingUtils";

/**
 * Renders heatmap settings (max notes for brightness).
 * @param target - Settings destination
 * @param plugin - Plugin instance
 */
export function renderHeatmapSettings(
	target: SettingsTarget,
	plugin: PluginLike
): void {
	const group = new SettingGroup(target, getSectionTitle(plugin, "heatmap"));

	// Heatmap max notes setting
	const sliderRenderer = new SliderSettingRenderer(1, 40, 1, plugin);
	const handleHeatmapMaxNotesChange = createSettingHandler({ plugin, settingKey: "heatmapMaxNotes" });
	sliderRenderer.render(group, {
		name: ts(plugin, "heatmapMaxNotes", "name"),
		description: ts(plugin, "heatmapMaxNotes", "description"),
		value: plugin.settings.heatmapMaxNotes,
		onChange: handleHeatmapMaxNotesChange,
	});

	// Heatmap max words setting
	const numberRenderer = new NumberSettingRenderer(plugin, 1);
	const handleHeatmapMaxWordsChange = createSettingHandler({ plugin, settingKey: "heatmapMaxWords" });
	numberRenderer.render(group, {
		name: ts(plugin, "heatmapMaxWords", "name"),
		description: ts(plugin, "heatmapMaxWords", "description"),
		value: plugin.settings.heatmapMaxWords,
		onChange: handleHeatmapMaxWordsChange,
	});

	// Heatmap hide date numbers setting
	const toggleRenderer = new ToggleSettingRenderer(plugin);
	const handleHeatmapHideDateNumbersChange = createSettingHandler({ plugin, settingKey: "heatmapHideDateNumbers" });
	toggleRenderer.render(group, {
		name: ts(plugin, "heatmapHideDateNumbers", "name"),
		description: ts(plugin, "heatmapHideDateNumbers", "description"),
		value: plugin.settings.heatmapHideDateNumbers,
		onChange: handleHeatmapHideDateNumbersChange,
	});
}
