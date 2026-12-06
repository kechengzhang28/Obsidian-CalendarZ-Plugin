# Development

## Requirements

Use Node.js 22.13 or later in the 22.x series and npm. The release workflow runs on Node.js 22.x.

## Local development

```bash
git clone https://github.com/kechengzhang28/Obsidian-CalendarZ-Plugin.git
cd Obsidian-CalendarZ-Plugin
npm ci
```

Run `npm run dev` to rebuild on source changes. Run `npm run test:vault` to build and install the plugin in the isolated Obsidian test vault. Follow the [test vault setup in the contributing guide](../CONTRIBUTING.md#test-in-obsidian).

## Build and checks

Run these commands from the repository root before opening a pull request.

```bash
npm run build
npm run lint
npm run check
```

The build runs TypeScript checks and bundles the plugin. The lint command uses the project’s ESLint configuration, including the Obsidian rules. The check command runs `svelte-check`. ESLint warnings do not fail the lint command by default. Run `npm run lint -- --max-warnings 0` to require zero warnings.

## Project structure

| Path | Responsibility |
| --- | --- |
| `src/main.ts` | Plugin lifecycle, commands, and event registration |
| `src/components/`, `src/stores/`, and `src/ui/` | Svelte calendar, reactive state, Obsidian views, and modals |
| `src/services/` | Daily, weekly, monthly, and yearly notes, tasks, and statistics |
| `src/settings/` | Defaults, settings tab, modules, and shared renderers |
| `src/locales/` and `src/i18n.ts` | English, Simplified Chinese, and Brazilian Portuguese strings and locale registration |
| `src/core/` and `src/utils/` | Shared types, constants, and date and path helpers |

## Settings compatibility

CalendarZ supports desktop Obsidian 1.12.3 and later. On Obsidian 1.13 and later, `getSettingDefinitions()` provides the settings UI and makes settings searchable. On 1.12.3, `display()` renders the settings tab. Both paths use the same settings modules. When changing a setting, verify rendering and persistence on both versions and verify search on 1.13 or later. [Obsidian settings migration guide](https://docs.obsidian.md/plugins/guides/migrate-declarative-settings)

## Release and review

1. Run the local build and checks. Push the candidate commit to GitHub, then use **Review branch → Run preview scan** in the CalendarZ entry on the Obsidian Community site. Specify the branch or commit SHA so the scanner checks the intended revision. [Obsidian review instructions](https://docs.obsidian.md/community-directory/manage-entry)
2. Before tagging, verify that `package.json`, `package-lock.json`, and `manifest.json` agree on the plugin version. Review the fallback entries in `versions.json` when changing `minAppVersion`. [Obsidian version mapping](https://docs.obsidian.md/Reference/Versions)
3. Push a tag that exactly matches the version in `manifest.json`, without a leading `v`. GitHub Actions builds the plugin, attests `main.js` and `styles.css`, and creates a draft release with those files and `manifest.json`. [Release workflow](../.github/workflows/release.yml)
4. Review and publish the draft. The Community directory scans the published release and updates its public Scorecard after the review completes. [Obsidian review instructions](https://docs.obsidian.md/community-directory/manage-entry)
