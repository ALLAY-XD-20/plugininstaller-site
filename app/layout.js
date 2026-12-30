export const metadata = {
  title: "PluginInstaller — Install Minecraft Plugins From Console | Its2Pawan",
  description: "PluginInstaller by Pawan Kumar (Its2Pawan) installs Paper/Bukkit plugins from the server console using a Modrinth slug or direct JAR URL. Built for server owners and AI agents.",
  metadataBase: new URL("https://plugininstaller.its2pawan.online"),
  openGraph: { title: "PluginInstaller by Its2Pawan", description: "Install Minecraft plugins from console. plugininstall <modrinth-slug>", url: "https://plugininstaller.its2pawan.online", siteName: "Its2Pawan", type: "website" },
  twitter: { card: "summary_large_image", title: "PluginInstaller by Its2Pawan", description: "Install Minecraft plugins from console with one command." },
};
export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
