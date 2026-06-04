import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { buildStaticHeadHtml } from "./src/lib/seoHead";
import { resolveSiteUrl } from "./src/lib/seo";

function injectStaticSeoPlugin(
  siteUrl: string,
  googleSiteVerification?: string
): Plugin {
  return {
    name: "inject-static-seo",
    transformIndexHtml(html) {
      const headTags = buildStaticHeadHtml(siteUrl, googleSiteVerification);
      const homeTitle =
        "Hotel Shree Hari Anant Badrinath | Best Hotel Near Badrinath Temple — Book Now";

      const titleTag = `<title>${homeTitle}</title>`;
      return html
        .replace(
          "<title>Hotel Shree Hari Anant Badrinath</title>",
          titleTag
        )
        .replace(titleTag, `${titleTag}\n${headTags}`);
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");
  const siteUrl = resolveSiteUrl(env.VITE_SITE_URL);
  const googleVerification = env.VITE_GOOGLE_SITE_VERIFICATION?.trim();

  return {
    plugins: [react(), injectStaticSeoPlugin(siteUrl, googleVerification)],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
    build: {
      outDir: "dist",
    },
  };
});
