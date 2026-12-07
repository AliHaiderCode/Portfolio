// Captures a screenshot of every project's live site into src/assets/projects/.
// Newsletter popups, cookie banners and chat bubbles are removed before the screenshot is taken.
//
// Usage (macOS, needs Google Chrome and Node 22+):
//   npm run previews                  capture only projects without a screenshot yet
//   npm run previews -- --force       re-capture everything
//   npm run previews -- hammitt jolyn re-capture only these (preview names)
//
// Set CHROME_PATH if Chrome is installed somewhere else.

import { execFile, spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

const run = promisify(execFile);
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(root, 'src/assets/projects');
const chrome = process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const userAgent =
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const WIDTH = 1440;
const HEIGHT = 1080;
const CONCURRENCY = 3;

const args = process.argv.slice(2);
const force = args.includes('--force');
const only = args.filter((a) => !a.startsWith('--'));

// Read url + preview pairs straight from the data file.
const source = readFileSync(join(root, 'src/data/projects.js'), 'utf8');
const projects = [...source.matchAll(/url:\s*'([^']+)',\s*preview:\s*'([^']+)'/g)].map(([, url, name]) => ({ url, name }));

const todo = projects.filter(({ name }) => {
    if (only.length) return only.includes(name);
    return force || !existsSync(join(outDir, `${name}.jpg`));
});

// Runs inside the page: removes fixed overlays (popups, cookie bars, chat widgets) but keeps a fixed header.
const CLEANUP = `(() => {
    const vw = innerWidth;
    const overlayName = /popup|modal|newsletter|klaviyo|privy|attentive|cookie|consent|geoloc|country|locali[sz]ation|chat|launcher|accessib|userway|gorgias|kustomer|ada-/i;
    document.querySelectorAll('dialog[open], [aria-modal="true"], [role="dialog"], [role="alertdialog"]').forEach((el) => el.remove());
    // Walk the page including shadow DOM (geolocation popups and chat widgets often live there).
    const all = [];
    const collect = (root) => root.querySelectorAll('*').forEach((el) => { all.push(el); if (el.shadowRoot) collect(el.shadowRoot); });
    collect(document.body);
    all.filter((el) => el.matches('dialog[open], [aria-modal="true"], [role="dialog"], [role="alertdialog"]')).forEach((el) => el.remove());
    for (const el of all) {
        if (!el.isConnected) continue;
        const cs = getComputedStyle(el);
        if (cs.position !== 'fixed' && cs.position !== 'absolute') continue;
        const r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) continue;
        const isHeader = r.top <= 1 && r.height < 220 && r.width > vw * 0.9;
        if (isHeader) continue;
        const name = (el.id || '') + ' ' + (typeof el.className === 'string' ? el.className : '');
        // Any fixed overlay goes; absolute ones only when they are clearly popups (high z-index or popup-like names).
        if (cs.position === 'fixed' || (Number(cs.zIndex) >= 100 && overlayName.test(name))) el.remove();
    }
    // Hide widgets that load later (chat bubbles, accessibility buttons).
    if (!document.getElementById('preview-cleanup')) {
        const style = document.createElement('style');
        style.id = 'preview-cleanup';
        style.textContent = 'iframe[title*="chat" i], iframe[id*="chat" i], [id*="chat-widget" i], [class*="chat-widget" i], [id*="launcher" i], [class*="acsb" i], [id*="accessibe" i], [class*="userway" i], [id*="userway" i], [id*="gorgias" i], [id*="kustomer" i], [class*="ada-" i], [id*="attentive" i], [class*="needsclick"][role="dialog"] { display: none !important; }';
        document.head.appendChild(style);
    }
    for (const node of [document.documentElement, document.body]) {
        node.style.setProperty('overflow', 'auto', 'important');
        node.style.setProperty('position', 'static', 'important');
        node.classList.remove('modal-open', 'overflow-hidden', 'no-scroll', 'noscroll', 'klaviyo-prevent-body-scrolling');
    }
    document.querySelectorAll('body > *').forEach((el) => { el.style.filter = 'none'; });
    window.scrollTo(0, 0);
})()`;

// Minimal Chrome DevTools Protocol client over Node's built-in WebSocket.
async function cdpSession(wsUrl) {
    const ws = new WebSocket(wsUrl);
    await new Promise((resolve, reject) => {
        ws.onopen = resolve;
        ws.onerror = reject;
    });
    let id = 0;
    const pending = new Map();
    const listeners = new Map();
    ws.onmessage = ({ data }) => {
        const msg = JSON.parse(data);
        if (msg.id && pending.has(msg.id)) {
            const { resolve, reject } = pending.get(msg.id);
            pending.delete(msg.id);
            if (msg.error) reject(new Error(msg.error.message));
            else resolve(msg.result);
        } else if (msg.method && listeners.has(msg.method)) {
            listeners.get(msg.method)();
        }
    };
    return {
        send: (method, params = {}) =>
            new Promise((resolve, reject) => {
                id += 1;
                pending.set(id, { resolve, reject });
                ws.send(JSON.stringify({ id, method, params }));
            }),
        once: (method) => new Promise((resolve) => listeners.set(method, resolve)),
        close: () => ws.close(),
    };
}

async function capture({ url, name }, attempt = 1) {
    const tmp = mkdtempSync(join(tmpdir(), 'preview-'));
    const profile = join(tmp, 'profile');
    const browser = spawn(
        chrome,
        ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--mute-audio', '--remote-debugging-port=0', `--user-data-dir=${profile}`, `--window-size=${WIDTH},${HEIGHT}`, 'about:blank'],
        { stdio: 'ignore' }
    );
    let session;
    try {
        // Chrome writes its debugging port into the profile folder.
        let port;
        for (let i = 0; i < 100 && !port; i += 1) {
            await sleep(100);
            const file = join(profile, 'DevToolsActivePort');
            if (existsSync(file)) port = readFileSync(file, 'utf8').split('\n')[0];
        }
        if (!port) throw new Error('Chrome did not start');
        const targets = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
        session = await cdpSession(targets.find((t) => t.type === 'page').webSocketDebuggerUrl);

        await session.send('Page.enable');
        await session.send('Network.setUserAgentOverride', { userAgent });
        await session.send('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: HEIGHT, deviceScaleFactor: 1, mobile: false });
        const loaded = session.once('Page.loadEventFired');
        await session.send('Page.navigate', { url });
        await Promise.race([loaded, sleep(45000)]);

        // Let delayed popups appear, then clear them (twice, for popups that open late).
        await sleep(6000);
        await session.send('Runtime.evaluate', { expression: CLEANUP });
        await sleep(3000);
        await session.send('Runtime.evaluate', { expression: CLEANUP });
        await sleep(1500);
        await session.send('Runtime.evaluate', { expression: CLEANUP });
        await sleep(500);

        const { data } = await session.send('Page.captureScreenshot', { format: 'png' });
        const png = join(tmp, 'shot.png');
        writeFileSync(png, Buffer.from(data, 'base64'));
        // Resize + compress to a ~100 KB JPEG (sips ships with macOS).
        await run('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '65', '-Z', '1000', png, '--out', join(outDir, `${name}.jpg`)]);
        console.log(`✓ ${name}`);
    } catch (error) {
        if (attempt < 2) return capture({ url, name }, attempt + 1);
        console.log(`✗ ${name} (${url}): ${error.message}`);
    } finally {
        session?.close();
        browser.kill('SIGKILL');
        await sleep(300);
        rmSync(tmp, { recursive: true, force: true });
    }
    return undefined;
}

mkdirSync(outDir, { recursive: true });
console.log(`Capturing ${todo.length} of ${projects.length} projects...`);
const queue = [...todo];
await Promise.all(
    Array.from({ length: CONCURRENCY }, async () => {
        while (queue.length) await capture(queue.shift());
    })
);
process.exit(0);
