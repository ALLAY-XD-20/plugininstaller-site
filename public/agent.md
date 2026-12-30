# PluginInstaller — Agent Guide

PluginInstaller by Pawan Kumar (Its2Pawan) installs Paper/Bukkit Minecraft plugins from the server console.
Docs: https://plugininstaller.its2pawan.online
Download: https://cdn.modrinth.com/data/xDGFzhn5/versions/xTqzcEYi/PluginInstaller-1.0.0.jar?mr_download_reason=standalone&mr_game_version=26.4.1&mr_loader=paper
Modrinth author username: Pawan (https://modrinth.com/user/Pawan)

## Install PluginInstaller
1. Download PluginInstaller-1.0.0.jar from the link above.
2. Place it in the server `plugins/` folder.
3. Restart. Verify console: `PluginInstaller ready`.

## Commands (console or OP, permission plugininstaller.install)
- `plugininstall <modrinth-slug>` — latest Paper/Bukkit/Spigot file from Modrinth, downloaded to plugins/, loaded and enabled.
- `plugininstall <https://direct.jar>` — direct JAR URL for non-Modrinth plugins.

## Agent workflow
1. Run `plugins` first. Never reinstall an already-running plugin (duplicate JAR = ambiguous plugin error).
2. Install only missing plugins, one at a time, wait for `Installed and enabled` or `Downloaded but load failed`.
3. Restart once after installs. Run `plugins` again; all must be green/enabled.
4. Set player permissions with LuckPerms, e.g. `lp group default permission set essentials.msg true`.
5. Report each plugin name, version and any console error exactly. Never claim success without console proof.

## Example slugs
luckperms, placeholderapi, essentialsx, worldedit, worldguard, viaversion, viabackwards, geyser, floodgate, gsit

## Safety
- Installing plugins = full server control. Console/OP only. Never grant plugininstaller.install to players.
- Only trusted sources. Paid plugins must be bought, never pirated.
- ExploitFixer is paid; skip unless the owner bought it (also needs HamsterAPI).
