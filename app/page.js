const DOWNLOAD = "https://cdn.modrinth.com/data/xDGFzhn5/versions/xTqzcEYi/PluginInstaller-1.0.0.jar?mr_download_reason=standalone&mr_game_version=26.4.1&mr_loader=paper";
const SOCIALS = [
  ["GitHub", "https://github.com/Its2Pawan"], ["GitHub ALLAY-XD-20", "https://github.com/ALLAY-XD-20"],
  ["Portfolio", "https://www.its2pawan.online"], ["Modrinth", "https://modrinth.com/user/Pawan"],
  ["Instagram", "https://instagram.com/its2pawan"], ["YouTube", "https://youtube.com/@Its2Pawan"],
  ["Discord", "https://discord.com/users/allay_gaming_x"], ["dev.to", "https://dev.to/its2pawan"],
  ["Hashnode", "https://its2pawan.hashnode.dev"], ["Medium", "https://medium.com/@Its2Pawan"],
  ["Twitch", "https://twitch.tv/its2pawan"], ["Kaggle", "https://kaggle.com/its2pawan"],
  ["Product Hunt", "https://producthunt.com/@its2pawan"], ["Quora Space", "https://its2pawan.quora.com"],
  ["itch.io", "https://its2pawan.itch.io"], ["Email", "mailto:its2pawan.offical@gmail.com"],
];
const css = `
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;background:#0e1013;color:#f5f5f7;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Helvetica Neue",Arial,sans-serif}
a{color:#1bd96a;text-decoration:none}a:hover{text-decoration:underline}
.nav{position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:10;display:flex;gap:22px;align-items:center;padding:12px 22px;border-radius:999px;background:rgba(22,24,28,.72);backdrop-filter:blur(20px) saturate(160%);border:1px solid rgba(255,255,255,.12);font-size:15px}
.nav b{color:#fff}.nav a{color:#e8e8ed}
.hero{padding:170px 24px 90px;text-align:center;background:radial-gradient(900px 500px at 50% -10%,rgba(27,217,106,.28),transparent 65%),#0e1013}
.hero h1{font-size:clamp(52px,9vw,104px);letter-spacing:-.022em;line-height:1.02;margin:0}
.hero h1 span{color:#1bd96a}.hero p{font-size:clamp(19px,2.6vw,27px);color:#a7adb8;max-width:820px;margin:26px auto;line-height:1.45}
.btn{display:inline-block;background:#1bd96a;color:#07130b!important;font-weight:700;padding:16px 32px;border-radius:999px;font-size:18px;margin:6px}
.btn2{display:inline-block;background:rgba(255,255,255,.1);color:#fff!important;padding:16px 32px;border-radius:999px;font-size:18px;margin:6px;border:1px solid rgba(255,255,255,.16)}
.wrap{max-width:980px;margin:auto;padding:30px 24px 80px}
.card{background:#16181c;border:1px solid #262a31;border-radius:28px;padding:36px;margin:26px 0}
h2{font-size:clamp(32px,5vw,52px);letter-spacing:-.018em;margin:0 0 18px}h3{font-size:24px;margin:28px 0 10px}
p,li{font-size:18px;line-height:1.65;color:#c9ced8}
code{background:#0b0d10;border:1px solid #2b3038;border-radius:10px;padding:3px 9px;color:#7dffb0;font-size:16px}
pre{background:#0b0d10;border:1px solid #2b3038;border-radius:18px;padding:22px;overflow:auto;color:#d7ffe4;font-size:16px;line-height:1.6}
table{width:100%;border-collapse:collapse;font-size:17px}td,th{border-bottom:1px solid #262a31;padding:14px;text-align:left;color:#c9ced8}
footer{background:#08090b;padding:60px 24px;text-align:center;color:#8b919d}
footer .links{display:flex;flex-wrap:wrap;gap:14px 24px;justify-content:center;max-width:900px;margin:24px auto}
@media(max-width:640px){.nav{gap:14px;font-size:14px;width:94%}.card{padding:26px}}
`;
export default function Page() {
  return (<main>
    <style>{css}</style>
    <nav className="nav"><b>PluginInstaller</b><a href="#install">Install</a><a href="#usage">Usage</a><a href="#agents">Agents</a><a href={DOWNLOAD}>Download</a></nav>
    <section className="hero">
      <h1>Install plugins.<br /><span>From console.</span></h1>
      <p>PluginInstaller by Pawan Kumar (Its2Pawan) downloads and enables Paper/Bukkit plugins with one console command — by Modrinth slug or direct JAR URL. Made for server owners and AI agents managing Minecraft servers.</p>
      <a className="btn" href={DOWNLOAD}>Download PluginInstaller 1.0.0</a>
      <a className="btn2" href="#usage">Read the docs</a>
      <p style={{fontSize:16}}>Paper 26.4.1 · Java 25 · Version 1.0.0 · Free</p>
    </section>
    <div className="wrap">
      <section className="card" id="install"><h2>Install</h2>
        <ol>
          <li>Download <a href={DOWNLOAD}>PluginInstaller-1.0.0.jar</a> from Modrinth CDN.</li>
          <li>Put the JAR in your server <code>plugins/</code> folder.</li>
          <li>Restart the server. Console shows: <code>PluginInstaller ready</code></li>
          <li>Run installs from console or as OP in game.</li>
        </ol>
      </section>
      <section className="card" id="usage"><h2>Usage</h2>
        <h3>Install from Modrinth slug</h3>
        <pre>{`plugininstall luckperms
plugininstall placeholderapi
plugininstall essentialsx
plugininstall gsit`}</pre>
        <p>The slug is the last part of a Modrinth project URL. Example: modrinth.com/plugin/<b>gsit</b> → <code>plugininstall gsit</code>. PluginInstaller picks the latest Paper/Bukkit/Spigot file, downloads it into <code>plugins/</code>, loads it and enables it.</p>
        <h3>Install from direct JAR URL</h3>
        <pre>{`plugininstall https://example.com/MyPlugin.jar`}</pre>
        <p>Use this for plugins not on Modrinth, like ProtocolLib or AuthMe release JARs.</p>
        <h3>Permissions</h3>
        <table><tbody>
          <tr><th>Permission</th><th>Default</th><th>Use</th></tr>
          <tr><td><code>plugininstaller.install</code></td><td>OP</td><td>Run /plugininstall</td></tr>
        </tbody></table>
        <p>Console always has access. Never give this permission to normal players — installing a plugin is full server control.</p>
        <h3>Notes</h3>
        <ul>
          <li>If a plugin fails to hot-load, it is still downloaded — restart the server to enable it.</li>
          <li>Do not install a plugin that is already running; duplicate JARs cause ambiguous plugin errors. Check with <code>plugins</code> first, restart after updates.</li>
          <li>Some plugins need dependencies or a restart for config generation.</li>
          <li>Only install plugins from sources you trust.</li>
        </ul>
      </section>
      <section className="card" id="agents"><h2>For AI agents</h2>
        <p>Agents managing a Minecraft server can use PluginInstaller as the install primitive: check <code>plugins</code>, install missing plugins by slug, restart once, verify all plugins are green, then set permissions with LuckPerms.</p>
        <pre>{`plugins
plugininstall luckperms
plugininstall essentialsx
plugininstall gsit
restart
plugins
lp group default permission set essentials.msg true
lp group default permission set gsit.sit true`}</pre>
        <p>Machine-readable guide: <a href="/agent.md">/agent.md</a> · <a href="/robots.txt">robots.txt</a> · <a href="/sitemap.xml">sitemap.xml</a></p>
      </section>
      <section className="card"><h2>Example full setup</h2>
        <pre>{`plugininstall luckperms
plugininstall placeholderapi
plugininstall essentialsx
plugininstall worldedit
plugininstall worldguard
plugininstall viaversion
plugininstall viabackwards
plugininstall geyser
plugininstall floodgate
plugininstall gsit`}</pre>
        <p>Verified live on Paper 26.4.1 with 13 plugins enabled, including Geyser + Floodgate for Bedrock players on port 19132.</p>
      </section>
    </div>
    <footer>
      <h3 style={{color:"#fff"}}>Pawan Kumar (Its2Pawan) — Vibe Coder</h3>
      <div className="links">{SOCIALS.map(([n,u]) => <a key={n} href={u}>{n}</a>)}</div>
      <p>PluginInstaller © Its2Pawan · plugininstaller.its2pawan.online</p>
    </footer>
  </main>);
}
