import type { PluginLike } from "../../core/types";
import { SettingGroup } from "../ui/SettingGroup";
import type { SettingsTarget } from "../ui/SettingGroup";
import { ToggleSettingRenderer } from "../ui/SettingRenderer";
import { createSettingHandler, ts, getSectionTitle } from "../settingUtils";

/**
 * Renders click behavior settings.
 * @param target - Settings destination
 * @param plugin - Plugin instance
 */
export function renderClickSettings(target: SettingsTarget, plugin: PluginLike): void {
	const group = new SettingGroup(target, getSectionTitle(plugin, "click"));

	// Confirm before creating daily note setting
	const toggleRenderer = new ToggleSettingRenderer(plugin);
	const handleConfirmChange = createSettingHandler({ plugin, settingKey: "confirmBeforeCreate" });
	toggleRenderer.render(group, {
		name: ts(plugin, "confirmBeforeCreate", "name"),
		description: ts(plugin, "confirmBeforeCreate", "description"),
		value: plugin.settings.confirmBeforeCreate,
		onChange: handleConfirmChange,
	});
}
