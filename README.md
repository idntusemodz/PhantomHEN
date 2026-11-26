# ☠️ PhantomHEN — PS4 14.02 Jailbreak Host

> **Firmware:** 14.02 · **HEN:** 184 · **Build:** v3 · **Status:** 🟢 Active

A clean, browser-based jailbreak host for PS4 firmware **14.02**.  
Point your PS4 browser at the GitHub Pages URL and tap the button — that's it.

---

## 🚀 How To Use

1. Make sure your PS4 is on **firmware 14.02**
2. Open the PS4 browser and navigate to:
   ```
   https://idntusemodz.github.io/PhantomHEN/
   ```
3. Tap **"Start Jailbreak"** on the page
4. Wait for HEN to load — you'll get a notification when it's done ✅

---

## 🎮 AkatsukiBO2 Mod Menu (CUSA57548 v1.11)

Custom SPRX mod menu for Black Ops 2 Zombies, loaded automatically via plugins.ini.

**Features:**
- Zombie kills / round / points manipulation
- Perk & power-up toggles
- Godmode, speed, unlimited ammo
- Custom weapon setups
- Round skip / teleport
- In-game overlay menu activated in-match

**Plugin loads automatically** — no manual steps required after jailbreak.

---

## ⚙️ HEN Settings — What's New (v3)

The HEN settings menu (accessible from the PS4 notification area after jailbreak) has been fully expanded:

### Plugin System
- Individual **per-plugin on/off toggles** for every plugin in plugins.ini
- Mod plugins (AkatsukiBO2, didszm, PS4_Project8_BO2, etc.) listed separately from core HEN plugins
- Core plugins (bootloader, loader, mono, server, shellcore) show a warning dialog before disabling
- Plugin directory path and per-title config settings

### Package Installer
- **Install PKG From** dropdown: USB Drive, USB Drive 2, HDD Folder, Extended Storage, Network URL
- USB path configuration, subdirectory scan toggle
- **Install To** dropdown: Internal Storage, Extended Storage, Ask Each Time
- Debug-signed PKG support (required for homebrew)
- Network install with configurable URL
- Background queue and auto-delete after install options

### Dropdown Menus Throughout
All settings sections that benefit from selection menus now have proper `<list>` dropdowns instead of plain text inputs:
- Spoofer sections: region, firmware version, console model, language, country
- Network settings: DNS mode, proxy type, connection type
- Display settings: resolution, refresh rate, HDR mode
- Audio settings: output format, surround mode
- Debug settings: log level, kernel log destination

### Persistent XML
Settings XML is **baked into AkatsukiBO2.prx** — it writes the full hen_settings.xml in `module_start()` on every boot, so HEN's own regeneration is always overwritten with our custom menus. Cold reboots keep all settings intact.

---

## 📁 What's Included

| File | Purpose |
|------|---------|
| `index.html` | Landing page |
| `launch.html` | Exploit launcher |
| `jb-g.js` | WebKit exploit chain |
| `afterglow-g.js` | Kernel exploit |
| `core.js` / `mem.js` / `int64.js` | Exploit primitives |
| `ps4_offsets.js` | FW 14.02 kernel offsets |
| `hen1402_184.bin` | HEN 184 payload |
| `phantomhen_1402.bin` | PhantomHEN payload |

---

## ⚠️ Disclaimer

> This project is for **educational and research purposes only**.  
> Use on hardware you own. The author is not responsible for bans, bricks, or data loss.

---

## 👤 Author

**idntusemodz** · PS4/PS5 Modded Content · 14.02+ Jailbreak Hoster

---

*☠️ Akatsuki always watches.*
