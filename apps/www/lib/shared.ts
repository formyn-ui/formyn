export const siteName = "Formyn UI"
export const siteUrl = "https://formyn.dev"
export const docsRoute = "/docs"
export const registryUrl = process.env.FORMYN_REGISTRY_URL ?? `${siteUrl}/r`
export const gitConfig = { user: "formyn-ui", repo: "formyn", branch: "main" }
export const githubUrl = `https://github.com/${gitConfig.user}/${gitConfig.repo}`
