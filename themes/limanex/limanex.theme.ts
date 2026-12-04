// The limanex theme. `astryx experimental theme editor` wrote this file once and never changes it again.
// The checked settings live in limanex.settings.json and the generated limanex.settings.ts;
// change them with `astryx experimental theme editor set limanex ...`. Add your own changes below: they win over the settings.
import {defineTheme} from '@astryxdesign/core/theme';
import {limanexSettings} from './limanex.settings';

export const limanexTheme = defineTheme({
  extends: limanexSettings,
  name: 'limanex',
});
