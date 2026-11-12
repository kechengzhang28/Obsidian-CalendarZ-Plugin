import { Setting } from "obsidian";
import type { SettingDefinitionItem } from "obsidian";

export type SettingsTarget = HTMLElement | SettingDefinitionItem[];

interface SettingRow {
	name: string;
	desc: string | DocumentFragment;
	render: (setting: Setting) => void;
}

/** Builds the same settings rows for the legacy tab and the searchable tab. */
export class SettingGroup {
	private readonly addRow: (row: SettingRow) => void;

	constructor(target: SettingsTarget, title: string) {
		if (Array.isArray(target)) {
			const items: SettingRow[] = [];
			if (title) target.push({ type: "group", heading: title, items });
			this.addRow = row => (title ? items : target).push(row);
			return;
		}

		const groupEl = target.createDiv({ cls: "setting-group" });
		if (title) new Setting(groupEl).setName(title).setHeading();
		const contentEl = groupEl.createDiv({ cls: "setting-items" });
		this.addRow = row => {
			const setting = new Setting(contentEl).setName(row.name).setDesc(row.desc);
			row.render(setting);
		};
	}

	add(name: string, desc: string | DocumentFragment, render: (setting: Setting) => void): void {
		const row = { name, desc, render };
		this.addRow(row);
	}
}
