import { defineShikiSetup } from '@slidev/types';
import light from '@rizzello/viane-core/shiki/light.json';
import dark from '@rizzello/viane-core/shiki/dark.json';
export default defineShikiSetup(() => ({ themes: { light: light as any, dark: dark as any } }));
