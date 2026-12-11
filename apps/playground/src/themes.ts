import neutral from "@formyn/tokens/css/themes/neutral.css?inline"
import stone from "@formyn/tokens/css/themes/stone.css?inline"
import zinc from "@formyn/tokens/css/themes/zinc.css?inline"
import gray from "@formyn/tokens/css/themes/gray.css?inline"
import slate from "@formyn/tokens/css/themes/slate.css?inline"

export const themeCss = { neutral, stone, zinc, gray, slate } as const
export type PresetName = keyof typeof themeCss
