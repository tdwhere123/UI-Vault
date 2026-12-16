import test from 'node:test';
import {deletedIds, isKept, deletedUnder} from './test-fixtures/curation/deleted.mjs';
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {dirname, join} from 'node:path';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import vm from 'node:vm';
import {createPreviewLoader, composePreview} from './preview-runtime.mjs';
import {PREVIEW_ADAPTER_BOOTSTRAP, generatedAdapterFile, resolveAtlasAsset, resolveCssImageValue, installPreviewAdapters, MEDIA_SINK_COVERAGE} from './preview-adapters.mjs';
import {collectionAccountingFrom, loadCollectionAccounting} from './collection-accounting.mjs';
import {readFile} from 'node:fs/promises';

const root = dirname(fileURLToPath(import.meta.url));
const fixtures = join(root, 'test-fixtures');

function readFixtureText(rel) {
  return readFileSync(join(fixtures, rel), 'utf8');
}

function readZipText(fsPath, member) {
  return execFileSync('python3', ['-c', 'import sys,zipfile; z=zipfile.ZipFile(sys.argv[1]); sys.stdout.write(z.read(sys.argv[2]).decode())', fsPath, member], {maxBuffer: 16 * 1024 * 1024}).toString();
}

function listZipFile(fsPath) {
  return execFileSync('python3', ['-c', 'import sys,zipfile; print("\\n".join(zipfile.ZipFile(sys.argv[1]).namelist()))', fsPath]).toString().split(/\n/).filter(Boolean);
}

function readZipBytes(fsPath, member) {
  return execFileSync('python3', ['-c', 'import sys,zipfile; sys.stdout.buffer.write(zipfile.ZipFile(sys.argv[1]).read(sys.argv[2]))', fsPath, member], {maxBuffer: 16 * 1024 * 1024});
}

function packageNameFromNmPath(path) {
  const parts = String(path).replaceAll('\\', '/').split('/');
  const idx = parts.lastIndexOf('node_modules');
  if (idx < 0) return null;
  const rest = parts.slice(idx + 1);
  if (!rest[0]) return null;
  if (rest[0].startsWith('@') && rest[1]) return `${rest[0]}/${rest[1]}`;
  return rest[0];
}

function isNodeModulesPath(path) {
  const norm = String(path).replaceAll('\\', '/');
  return norm.includes('/node_modules/') || norm.startsWith('node_modules/');
}

function directPackagesFromMetafile(meta) {
  const direct = new Set();
  for (const [path, info] of Object.entries(meta.inputs || {})) {
    if (isNodeModulesPath(path)) continue;
    for (const imp of info.imports || []) {
      const name = packageNameFromNmPath(imp.path || '');
      if (name) direct.add(name);
    }
  }
  return [...direct].sort();
}

function sha256(buf) {
  return createHash('sha256').update(buf).digest('hex');
}


function securityError(message = 'The operation is insecure.') {
  return Object.assign(new Error(message), {name: 'SecurityError'});
}

function throwingStorage() {
  const boom = () => { throw securityError(); };
  return {get length() { boom(); }, key: boom, getItem: boom, setItem: boom, removeItem: boom, clear: boom};
}

function recipeOverwritesCss(source) {
  return /tailwindcss[\s\S]*-o[\s\S]*runtime\.css/.test(source) && !/componentCss|runtime\.esbuild\.css|runtime\.tailwind\.css/.test(source);
}

function recipeMergesComponentCss(source) {
  return source.includes('runtime.tailwind.css') && /componentCss|esbuildCss/.test(source) && source.includes('runtime.css');
}

test('old unique recipe overwrites component CSS; new unique recipe merges it, using flower-menu and content-scan', () => {
  const oldFlower = readFixtureText('css-recipe/overwrite-flower-menu-build.mjs');
  const oldScan = readFixtureText('css-recipe/overwrite-content-scan-build.mjs');
  assert.ok(recipeOverwritesCss(oldFlower), 'old flower-menu recipe overwrote runtime.css with Tailwind only');
  assert.ok(recipeOverwritesCss(oldScan), 'old content-scan recipe overwrote runtime.css with Tailwind only');
  const flower = join(root, 'batches/animata-20261111-04/bundles/flower-menu.zip');
  const scan = join(root, 'batches/animata-20261111-05/bundles/content-scan.zip');
  const flowerCss = readZipText(flower, 'src/animata/fabs/flower-menu.css');
  const scanCss = readZipText(scan, 'src/animata/feature-cards/content-scan.css');
  assert.match(flowerCss, /\.flower-petal/);
  assert.match(scanCss, /\.scanned-text/);
  const currentGlobal = readZipText(flower, 'src/global.css');
  assert.doesNotMatch(currentGlobal, /\.flower-petal|\.scanned-text|\.highlight\.active/);

  const newFlowerBuild = readZipText(flower, 'build.mjs');
  const newScanBuild = readZipText(scan, 'build.mjs');
  assert.ok(recipeMergesComponentCss(newFlowerBuild), 'new flower-menu recipe must merge component CSS into the unique runtime.css');
  assert.ok(recipeMergesComponentCss(newScanBuild), 'new content-scan recipe must merge component CSS into the unique runtime.css');
  assert.ok(!recipeOverwritesCss(newFlowerBuild));
  assert.ok(!recipeOverwritesCss(newScanBuild));
  assert.match(readZipText(flower, 'src/animata/fabs/flower-menu.css'), /\.flower-petal/);
  assert.match(readZipText(scan, 'src/animata/feature-cards/content-scan.css'), /\.scanned-text/);
});

test('rebuild products of the triggering packages keep their unique rules (old recipe products would not)', () => {
  const oldF = readFixtureText('css-recipe/overwrite-flower-menu-runtime.css');
  const newF = readFixtureText('css-recipe/merge-flower-menu-runtime.css');
  const oldS = readFixtureText('css-recipe/overwrite-content-scan-runtime.css');
  const newS = readFixtureText('css-recipe/merge-content-scan-runtime.css');
  assert.doesNotMatch(oldF, /\.flower-petal/, 'old recipe product must lack flower-menu rules');
  assert.match(newF, /\.flower-petal/, 'new recipe product must contain flower-menu rules');
  assert.doesNotMatch(oldS, /\.scanned-text|\.highlight\.active/, 'old recipe product must lack content-scan rules');
  assert.match(newS, /\.scanned-text/);
  assert.match(newS, /\.highlight\.active/);
});

function cssDeclarationFixture() {
  class CSSStyleDeclaration {
    constructor() { this._backgroundImage = ''; this._background = ''; }
  }
  Object.defineProperty(CSSStyleDeclaration.prototype, 'backgroundImage', {
    configurable: true,
    enumerable: true,
    get() { return this._backgroundImage; },
    set(v) { this._backgroundImage = String(v); },
  });
  Object.defineProperty(CSSStyleDeclaration.prototype, 'background', {
    configurable: true,
    enumerable: true,
    get() { return this._background; },
    set(v) { this._background = String(v); },
  });
  CSSStyleDeclaration.prototype.setProperty = function (name, value) {
    const n = String(name).toLowerCase();
    if (n === 'background-image') this.backgroundImage = value;
    else if (n === 'background') this.background = value;
  };
  class ImageElement {
    constructor() { this.attrs = {}; this.style = new CSSStyleDeclaration(); }
    setAttribute(k, v) { this.attrs[k] = String(v); }
    getAttribute(k) { return this.attrs[k] ?? null; }
  }
  Object.defineProperty(ImageElement.prototype, 'src', {
    configurable: true,
    enumerable: true,
    get() { return this.attrs.src ?? ''; },
    set(v) { this.attrs.src = String(v); },
  });
  const remote = 'https://images.unsplash.com/photo-1675285410608-ddd6bb430b19?q=80&w=2938';
  const context = {
    HTMLImageElement: ImageElement,
    CSSStyleDeclaration,
    __atlasAssets: {
      'placeholder.jpg': 'blob:review42/placeholder',
      'second.jpg': 'blob:review42/second',
      [remote]: 'blob:review42/placeholder',
      'https://images.unsplash.com/photo-1675285410608-ddd6bb430b19': 'blob:review42/placeholder',
    },
    history: {
      pushState() { throw securityError('opaque about:srcdoc'); },
      replaceState() { throw securityError('opaque about:srcdoc'); },
    },
    document: {documentElement: {getAttribute() { return null; }}},
  };
  context.window = context;
  for (const key of ['localStorage', 'sessionStorage']) {
    Object.defineProperty(context, key, {configurable: true, get() { throw securityError('opaque origin'); }});
  }
  vm.createContext(context);
  return {ImageElement, CSSStyleDeclaration, context, remote};
}

test('compose keeps CSP, and the CSS url helper remaps placeholder and declared remotes', () => {
  const assets = {'placeholder.jpg': 'blob:atlas/placeholder', 'https://images.unsplash.com/photo-1675285410608-ddd6bb430b19': 'blob:atlas/placeholder'};
  assert.equal(resolveCssImageValue('url("assets/placeholder.jpg?w=200")', assets), 'url("blob:atlas/placeholder")');
  assert.equal(resolveAtlasAsset('https://images.unsplash.com/photo-1675285410608-ddd6bb430b19?q=80&w=2938', assets), 'blob:atlas/placeholder');
  const html = '<html><head><link rel="stylesheet" href="a.css"></head><body><script src="a.js"></script></body></html>';
  const runtime = {css: 'a.css', js: 'a.js', cssHref: 'a.css', scriptSrc: 'a.js'};
  const composed = composePreview(html, 'body{}', 'consume()', runtime, assets);
  assert.match(composed, /img-src data: blob:/);
  assert.doesNotMatch(composed, /allow-same-origin/);
  const policy = composed.match(/Content-Security-Policy" content="([^"]+)"/)[1];
  assert.equal(policy, "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; img-src data: blob:; connect-src 'none'; form-action 'none'");
});

test('export and count consumers read ledger marks; Oxbow duplicate no longer claims a different password interaction', async () => {
  const acc = await loadCollectionAccounting({
    atlasDir: root,
    readFile: (name) => readFile(join(root, name), 'utf8'),
  });
  assert.equal(acc.newCatalogConnects, 554);
  assert.equal(acc.oldSourceReconnects, 21);
  assert.equal(acc.duplicateOriginalExclusions, 0);
  assert.equal(acc.novelSourceIdentityUpperBound, 533);
  assert.notEqual(acc.catalogRecordCount, 533);
  assert.equal(acc.verifiedNewIndependentUIs, acc.verifiedNewIndependentRecords.length);
  assert.equal(acc.covers, 0);
  assert.equal(acc.browserVisualQA, 0);
  const catalog = JSON.parse(readFileSync(join(root, 'candidate-catalog.json'), 'utf8'));
  const password = catalog.find((x) => x.id === 'oxbow:signin-password');
  const magic = catalog.find((x) => x.id === 'oxbow:signin-magic-link');
  if (!password && !magic) {
    // Both Oxbow sign-in blocks were removed by the 2026-12-16 curation; no duplicate mark may survive them.
    assert.ok(deletedIds.has('oxbow:signin-password') && deletedIds.has('oxbow:signin-magic-link'));
    assert.equal(catalog.filter((x) => x.collectionAccounting?.thisRoundRole === 'duplicate-excluded').length, acc.duplicateOriginalExclusions);
    return;
  }
  assert.equal(password.collectionAccounting.thisRoundRole, 'duplicate-excluded');
  assert.equal(magic.collectionAccounting.countsAsIndependentOriginal, true);
  assert.doesNotMatch(password.title, /密码登录/);
  assert.doesNotMatch(password.behavior, /填写密码/);
  assert.ok(!password.gaps.some((g) => /不是同一交互|密码登录区块/.test(g)));
  assert.match(password.behavior, /邮箱|魔法链接/);
});

test('reconnect packageEntry values are real zip members, not descriptive sentences', () => {
  const ids = [
    'animata:email-feature-card',
    'animata:integration-pills',
    'animata:notes',
    'animata:shopping-list',
    'animata:reminder-widget',
    'animata:sibling-focus-nav',
    'animata:fibonacci-lines',
    'animata:interactive-grid',
    'animata:gauge-chart',
    'animata:commit-graph',
  ];
  for (const id of ids) {
    const batch = {
      'animata:email-feature-card': 'animata-01',
      'animata:integration-pills': 'animata-01',
      'animata:notes': 'animata-02',
      'animata:shopping-list': 'animata-02',
      'animata:reminder-widget': 'animata-03',
      'animata:sibling-focus-nav': 'animata-03',
      'animata:fibonacci-lines': 'animata-03',
      'animata:interactive-grid': 'animata-04',
      'animata:gauge-chart': 'animata-04',
      'animata:commit-graph': 'animata-04',
    }[id];
    const man = JSON.parse(readFileSync(join(root, 'batches', batch, 'manifest.json'), 'utf8'));
    const item = man.items.find((x) => x.id === id);
    assert.ok(item, id);
    assert.equal(typeof item.packageEntry, 'string');
    assert.doesNotMatch(item.packageEntry, /shared source\.zip|component file/);
    const members = listZipFile(join(root, item.bundle || item.archive));
    assert.ok(members.includes(item.packageEntry), `${id} packageEntry ${item.packageEntry} must exist in ${item.bundle || item.archive}`);
  }
});

function extractWriteThemeUrl(source) {
  const start = source.indexOf('function writeThemeUrl');
  assert.ok(start >= 0, 'preview theme call site must define writeThemeUrl');
  const end = source.indexOf('const themeDefaults', start);
  assert.ok(end > start, 'writeThemeUrl must sit at the Tabler theme URL write IIFE');
  return source.slice(start, end);
}

function themeUrlContext({origin, href, pushImpl}) {
  const context = {
    origin,
    location: {href},
    window: null,
    history: {pushState: pushImpl, replaceState: pushImpl},
  };
  context.window = context;
  vm.createContext(context);
  return context;
}

test('media coverage only declares proven sinks; style.background stays uncovered without a broader monkey-patch', () => {
  assert.deepEqual(MEDIA_SINK_COVERAGE.supported, [
    'HTMLImageElement.prototype.src',
    "HTMLImageElement.prototype.setAttribute('src')",
    'CSSStyleDeclaration.backgroundImage',
    "CSSStyleDeclaration.setProperty('background-image')",
  ]);
  assert.ok(MEDIA_SINK_COVERAGE.uncovered.some((x) => /style\.background/.test(x)));
  assert.doesNotMatch(PREVIEW_ADAPTER_BOOTSTRAP, /n === "background-image" \|\| n === "background"/);
  assert.match(PREVIEW_ADAPTER_BOOTSTRAP, /n === "background-image"/);
  const coverage = JSON.parse(readFileSync(join(root, 'MEDIA-SINK-COVERAGE.json'), 'utf8'));
  assert.deepEqual(coverage.supported, MEDIA_SINK_COVERAGE.supported);
  assert.equal(coverage.cspUnchanged.includes('img-src data: blob:'), true);

  const carousel = readZipText(join(root, 'batches/animata-20261111-04/bundles/image-carousel.zip'), 'original.tsx');
  assert.match(carousel, /backgroundImage:\s*`url\(\$\{item\.image\}\)`/);
  assert.doesNotMatch(carousel, /style\.background\s*=/);
  const sleep = readZipText(join(root, 'batches/animata-20261111-01/bundles/sleep-tracker.zip'), 'original.tsx');
  assert.match(sleep, /<img[\s\S]*src=\{image\}/);
  assert.doesNotMatch(sleep, /style\.background\s*=/);
});

test('production bootstrap: prior CSS, named-property, and remote mapping fail; current tip passes', async () => {
  const prior = await import(pathToFileURL(join(fixtures, 'preview-adapters/prior-preview-adapters.mjs')).href);
  const oldBoot = prior.PREVIEW_ADAPTER_BOOTSTRAP;
  const {ImageElement, context: oldContext, remote} = cssDeclarationFixture();
  vm.runInContext(oldBoot, oldContext);
  const oldImage = new ImageElement();
  oldImage.src = 'assets/placeholder.jpg?w=200&h=200';
  assert.equal(oldImage.src, 'blob:review42/placeholder', 'existing img.src+query bridge on the old tip must stay valid');
  oldImage.style.backgroundImage = 'url("assets/placeholder.jpg")';
  assert.equal(oldImage.style.backgroundImage, 'url("assets/placeholder.jpg")', 'old production IIFE does not remap CSS backgroundImage');
  oldContext.localStorage.setItem('tabler-theme', 'dark');
  assert.notEqual(oldContext.localStorage['tabler-theme'], 'dark', 'old memory Storage lacks named-property reads');
  assert.equal(resolveAtlasAsset(remote, {'placeholder.jpg': 'blob:review42/placeholder'}), remote, 'resolver without aliases does not invent a mapping');

  const fresh = cssDeclarationFixture();
  vm.runInContext(PREVIEW_ADAPTER_BOOTSTRAP, fresh.context);
  const image = new fresh.ImageElement();
  image.src = 'assets/placeholder.jpg?w=200&h=200';
  assert.equal(image.src, 'blob:review42/placeholder');
  image.setAttribute('src', 'assets/second.jpg?size=2');
  assert.equal(image.getAttribute('src'), 'blob:review42/second');
  image.style.backgroundImage = 'url("assets/placeholder.jpg")';
  assert.equal(image.style.backgroundImage, 'url("blob:review42/placeholder")');
  image.style.setProperty('background-image', 'url("assets/second.jpg")');
  assert.equal(image.style.backgroundImage, 'url("blob:review42/second")');
  image.style.backgroundImage = `url("${fresh.remote}")`;
  assert.equal(image.style.backgroundImage, 'url("blob:review42/placeholder")');
  fresh.context.localStorage.setItem('tabler-theme', 'dark');
  assert.equal(fresh.context.localStorage.getItem('tabler-theme'), 'dark');
  assert.equal(fresh.context.localStorage['tabler-theme'], 'dark');

  // The Tabler page that supplied the real currentValue reader was removed by the 2026-12-16 curation;
  // the same named-property read is exercised directly through the bootstrap Storage.
  assert.equal(vm.runInContext('localStorage["tabler-theme"] || "auto"', fresh.context), 'dark');
  assert.throws(
    () => fresh.context.history.pushState({}, '', 'about:srcdoc?theme=dark'),
    (err) => err && err.name === 'SecurityError',
    'production bootstrap must not swallow History SecurityError for arbitrary consumers'
  );
  image.style.background = 'url("assets/placeholder.jpg")';
  assert.equal(image.style.background, 'url("assets/placeholder.jpg")', 'style.background shorthand is uncovered and must not be silently remapped');
  image.style.setProperty('background', 'url("assets/second.jpg")');
  assert.equal(image.style.background, 'url("assets/second.jpg")', "setProperty('background') shorthand is uncovered");
});
