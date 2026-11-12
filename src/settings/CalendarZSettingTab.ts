import {App, Plugin, PluginSettingTab, requireApiVersion} from "obsidian";
import type { SettingDefinitionItem } from "obsidian";
import type { PluginLike } from "../core/types";
import type { SettingsTarget } from "./ui/SettingGroup";
import {renderLanguageSettings} from "./modules/language";
import {renderBasicSettings} from "./modules/basic";
import {renderStatisticsSettings} from "./modules/statistics";
import {renderDotsSettings} from "./modules/dots";
import {renderHeatmapSettings} from "./modules/heatmap";
import {renderClickSettings} from "./modules/click";
import {renderWeekNoteSettings} from "./modules/weekNote";
import {renderMonthNoteSettings} from "./modules/monthNote";
import {renderYearNoteSettings} from "./modules/yearNote";

/**
 * Settings tab for the CalendarZ plugin.
 * Provides UI for configuring all plugin settings.
 */
export class CalendarZSettingTab extends PluginSettingTab {
	/** Plugin instance for accessing settings and i18n */
	plugin: PluginLike;

	/**
	 * Creates a new settings tab instance
	 * @param app - Obsidian app instance
	 * @param plugin - Plugin instance implementing PluginLike interface
	 */
	constructor(app: App, plugin: Plugin & PluginLike) {
		super(app, plugin);
		this.plugin = plugin;
	}

	/** Renders the settings tab on Obsidian versions before 1.13. */
	display(): void {
		this.renderLegacySettings();
	}

	private renderLegacySettings(): void {
		const {containerEl} = this;
		containerEl.empty();
		this.buildSettings(containerEl, () => this.renderLegacySettings());
	}

	getSettingDefinitions(): SettingDefinitionItem[] {
		const definitions: SettingDefinitionItem[] = [];
		this.buildSettings(definitions, () => {
			if (requireApiVersion("1.13.0")) this.update();
		});
		return definitions;
	}

	private buildSettings(target: SettingsTarget, refreshDisplay: () => void): void {
		renderLanguageSettings(target, this.plugin, refreshDisplay);
		renderBasicSettings(target, this.plugin);
		renderStatisticsSettings(target, this.plugin, this.app);
		renderDotsSettings(target, this.plugin);
		renderHeatmapSettings(target, this.plugin);
		renderClickSettings(target, this.plugin);
		renderWeekNoteSettings(target, this.plugin);
		renderMonthNoteSettings(target, this.plugin);
		renderYearNoteSettings(target, this.plugin);
	}
}
