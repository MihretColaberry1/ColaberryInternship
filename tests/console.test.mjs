// The six-panel console (STORY-000, current brief of 2026-11-03), rendered for real through the fake
// DOM: panel order, the endpoint each panel names (criterion 1), the five states and how they differ
// (criterion 2), one primary action per panel, collapsed details, and no trace of the nine tabs.
// Run from the repository root: node --test tests/console.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

import { installFakeDom, findAll, hasClass } from './fake-dom.mjs';
import { PLATFORM_SYNC_FILE, SNAPSHOT_FILE, loadAgentDomainData } from '../command-center/agent-domain-data.js';
import { ENDPOINTS, PANEL_ENDPOINTS } from '../command-center/agent-domain-facts.js';
import { loadProjectData } from '../command-center/data.js';
import { buildOverviewModel } from '../command-center/model.js';
import { PANEL_ORDER, renderConsole } from '../command-center/console.js';
import { TEN_RUNGS_TITLE } from '../command-center/panel-ladder.js';
import { ticksAheadOfVerifier } from '../command-center/verification-model.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// Repo files from disk; the snapshot always answers 404, so a local snapshot cannot change results.
async function diskFetch(url) {
  if (url === SNAPSHOT_FILE) return { ok: false, status: 404, json: async () => null };
  try {
    const text = await readFile(path.join(ROOT, url), 'utf8');
    return { ok: true, status: 200, json: async () => JSON.parse(text) };
  } catch (err) {
    if (err.code === 'ENOENT') return { ok: false, status: 404, json: async () => null };
    throw err;
  }
}

// `sync: false` makes the platform-synced file answer 404, to render the page without it.
// `queue` is a FIXTURE: the real synced file with its governance requests replaced, so a test of an empty
// or a filled queue does not depend on what happens to be filed today.
async function realInputs({ sync = true, queue } = {}) {
  const fetchImpl = queue ? async (url) => {
    if (url !== PLATFORM_SYNC_FILE) return diskFetch(url);
    const json = await (await diskFetch(url)).json();
    const pending = queue.filter((r) => r.status === 'submitted').length;
    return { ok: true, status: 200, json: async () => ({ ...json, governance: { ...json.governance, requests: queue, pending } }) };
  } : sync ? diskFetch
    : async (url) => (url === PLATFORM_SYNC_FILE ? { ok: false, status: 404, json: async () => null } : diskFetch(url));
  const domain = { status: 'loaded', ...(await loadAgentDomainData({ fetchImpl })) };
  const data = await loadProjectData({ fetchImpl: diskFetch });
  return { domain, project: { status: 'loaded', data, model: buildOverviewModel(data, new Date('2026-11-03T18:00:00Z')), error: null } };
}

function renderPanels(domain, project) {
  const remove = installFakeDom();
  try {
    return findAll(renderConsole(domain, project), hasClass('panel'));
  } finally { remove(); }
}

/** A FIXTURE queue of one request, for tests that need a filled queue. */
const ONE_REQUEST = [{ kind: 'tool', status: 'submitted', title: 'Grant repo_read', requested_at: '2026-11-12T15:00:00Z', approved_at: null }];

const byId = (panels) => Object.fromEntries(panels.map((p) => [p.getAttribute('data-panel'), p]));
const GET = (key) => `GET ${ENDPOINTS[key]}`;
const endpointsNamed = (p) => new Set(findAll(findAll(p, hasClass('panel-reads'))[0], hasClass('src-endpoint'))
  .map((tag) => findAll(tag, hasClass('src-detail'))[0]?.textContent.replace(/^ · /, '')));
// Display id to the brief's panel number (docs/stories/STORY-000.md).
const BRIEF = { employee: 1, inventory: 2, ladder: 3, behaviour: 4, governance: 5, gaps: 6 };

test('six panels render in the brief order, each numbered with its brief panel number', async () => {
  const { domain, project } = await realInputs();
  const panels = renderPanels(domain, project);
  assert.deepEqual(panels.map((p) => p.getAttribute('data-panel')), PANEL_ORDER);
  // Aleem's review of PR #1 (2026-11-08), required change 2: the brief's order, the same for every domain.
  assert.deepEqual(PANEL_ORDER, ['employee', 'inventory', 'ladder', 'behaviour', 'governance', 'gaps']);
  panels.forEach((p, i) => assert.equal(findAll(p, hasClass('panel-order'))[0].textContent, String(i + 1)));
  // The number on screen is the brief's number for that panel, so a reviewer moving between domains reads the same thing.
  panels.forEach((p) => assert.equal(findAll(p, hasClass('panel-order'))[0].textContent, String(BRIEF[p.getAttribute('data-panel')])));
});

test('criterion 1: each panel names, as whole tags, every endpoint the brief assigns it', async () => {
  const { domain, project } = await realInputs();
  const panels = byId(renderPanels(domain, project));
  for (const [id, n] of Object.entries(BRIEF)) {
    const named = endpointsNamed(panels[id]);
    for (const k of PANEL_ENDPOINTS[n]) assert.ok(named.has(GET(k)), `${id} does not name ${GET(k)}: ${[...named].join(', ')}`);
  }
  for (const k of Object.keys(ENDPOINTS)) assert.ok(endpointsNamed(panels.gaps).has(GET(k)), `gaps does not name ${GET(k)}`);
});

test('today, from the platform sync: all six panels are ready, Panel 5 because the live queue holds requests', async () => {
  const { domain, project } = await realInputs();
  const panels = byId(renderPanels(domain, project));
  const states = Object.fromEntries(Object.entries(panels).map(([id, p]) => [id, p.getAttribute('data-state')]));
  assert.deepEqual(states, { employee: 'ready', governance: 'ready', inventory: 'ready', ladder: 'ready', behaviour: 'ready', gaps: 'ready' });
  for (const id of ['employee', 'governance']) assert.equal(findAll(panels[id], hasClass('not-available')).length, 0, id);
});

test('with neither a snapshot nor the platform sync: Panels 1 to 5 are "Not available", and Panel 6 is ready', async () => {
  // Panels 2-4 read the platform's capability records and Panel 3 its authority record, both from the
  // synced file, so without it they say what is missing. The pinned research file is not used in its place.
  const { domain, project } = await realInputs({ sync: false });
  const panels = byId(renderPanels(domain, project));
  const states = Object.fromEntries(Object.entries(panels).map(([id, p]) => [id, p.getAttribute('data-state')]));
  assert.deepEqual(states, { employee: 'not_available', governance: 'not_available', inventory: 'not_available', ladder: 'not_available', behaviour: 'not_available', gaps: 'ready' });
  for (const id of ['employee', 'inventory', 'ladder', 'behaviour', 'governance']) {
    const block = findAll(panels[id], hasClass('not-available'));
    assert.equal(block.length, 1, id);
    for (const word of ['Missing', 'Waiting for', 'Will show']) assert.match(block[0].textContent, new RegExp(word), id);
    assert.match(findAll(panels[id], hasClass('state-chip'))[0].textContent, /Not available/);
  }
});

test('criterion 2: a loading panel says "Loading", is aria-busy, and carries no "Not available" block', async () => {
  const panels = renderPanels({ status: 'loading' }, null);
  assert.equal(panels.length, 6);
  for (const p of panels) {
    assert.equal(p.getAttribute('data-state'), 'loading', p.getAttribute('data-panel'));
    assert.equal(p.getAttribute('aria-busy'), 'true');
    assert.match(findAll(p, hasClass('state-chip'))[0].textContent, /Loading/);
    assert.equal(findAll(p, hasClass('not-available')).length, 0);
  }
});

test('a refused capture is an error with the HTTP status, not "Not available" and not loading', async () => {
  const { domain, project } = await realInputs();
  const refused = { state: 'refused', status: 403, fetched_at: '2026-11-03T18:00:00Z', message: null };
  const refuse = (d) => ({ ...d, snapshot: { ...d.snapshot, status: 'captured', endpoints: { ...d.snapshot.endpoints, mine: refused, requests: refused } } });
  const panels = byId(renderPanels(refuse(domain), project));
  assert.equal(panels.employee.getAttribute('data-state'), 'error');
  assert.equal(findAll(panels.employee, hasClass('error-block'))[0].getAttribute('role'), 'alert');
  assert.match(findAll(panels.employee, hasClass('error-block'))[0].textContent, /HTTP 403/);
  // Panel 5 reads only the platform's synced whole-domain queue, so a refused personal capture of the
  // -mine route does not touch it (2026-11-14): empty or filled, the headline and every request row stay the
  // same. (The panel's tool-grant line does change: grants come from the agent record, which was refused.)
  const queueText = (p) => [hasClass('panel-headline'), (el) => el.tagName === 'TABLE' && el.textContent.includes('Proposed by')]
    .flatMap((match) => findAll(p, match)).map((el) => el.textContent);
  for (const [queue, state] of [[[], 'empty'], [ONE_REQUEST, 'ready']]) {
    const inputs = await realInputs({ queue });
    const before = byId(renderPanels(inputs.domain, inputs.project)).governance;
    const after = byId(renderPanels(refuse(inputs.domain), inputs.project)).governance;
    assert.equal(after.getAttribute('data-state'), state);
    assert.equal(queueText(after).length, queue.length ? 2 : 1, 'the headline, plus the one request table when a request is filed');
    assert.deepEqual(queueText(after), queueText(before));
  }
});

test('a malformed capability section puts the capability panels in an error state, said in words', async () => {
  const { domain } = await realInputs();
  const broken = { ...domain, snapshot: { ...domain.snapshot, sync: { ...domain.snapshot.sync,
    capabilities: { status: 'invalid', error: '.colaberry/agent-domain.json capabilities[3] is not a well-formed capability record', rows: [], size: 0 } } } };
  const panels = byId(renderPanels(broken, null));
  for (const id of ['inventory', 'ladder', 'behaviour']) {
    assert.equal(panels[id].getAttribute('data-state'), 'error', id);
    assert.match(panels[id].textContent, /The platform's capability records could not be used\..*capabilities\[3\] is not a well-formed capability record/, id);
  }
  assert.doesNotMatch(panels.gaps.textContent, /0 of 0/);
});

test('an empty governance queue says so, instead of an empty table', async () => {
  const { domain, project } = await realInputs({ queue: [] });
  const panels = byId(renderPanels(domain, project));
  assert.equal(panels.governance.getAttribute('data-state'), 'empty');
  assert.match(panels.governance.textContent, /No change or tool requests are in the Product Experience governance queue/);
});

test('a filled governance queue is ready, and never says it is empty', async () => {
  const { domain, project } = await realInputs({ queue: ONE_REQUEST });
  const panels = byId(renderPanels(domain, project));
  assert.equal(panels.governance.getAttribute('data-state'), 'ready');
  assert.match(panels.governance.textContent, /1 of 1 requests is waiting on a human decision \(submitted\)/);
  assert.doesNotMatch(panels.governance.textContent, /No change or tool requests are in the Product Experience governance queue/);
});

test('every panel has exactly one primary action, and every disclosure starts collapsed', async () => {
  const { domain, project } = await realInputs();
  for (const p of renderPanels(domain, project)) {
    assert.equal(findAll(p, hasClass('btn-primary')).length, 1, p.getAttribute('data-panel'));
    for (const d of findAll(p, hasClass('disclosure'))) assert.equal(d.getAttribute('open'), null);
  }
});

test('content from the old tabs is carried into the panels, and the tabs themselves are gone', async () => {
  const { domain, project } = await realInputs();
  const remove = installFakeDom();
  try {
    const out = renderConsole(domain, project);
    const panels = byId(findAll(out, hasClass('panel')));
    const summaries = (id) => findAll(panels[id], (el) => el.tagName === 'SUMMARY').map((s) => s.textContent);
    assert.ok(summaries('inventory').some((t) => t.startsWith('Stories: your ticks and the platform verifier')));
    assert.ok(summaries('inventory').some((t) => t.startsWith('Release timeline')));
    assert.ok(summaries('governance').some((t) => t.startsWith('Guardrails waiting on a human')));
    assert.ok(summaries('gaps').some((t) => t.startsWith('Not in the project plan yet')));
    assert.equal(findAll(out, hasClass('tabs')).length, 0);
    assert.doesNotMatch(findAll(out, () => true).map((n) => n.textContent).join(''), /SAMPLE DATA|Sample mode/);
  } finally { remove(); }
});

// Aleem's re-review of PR #1 (2026-11-13): the ten rungs are folded into a closed disclosure, so the
// ladder panel ends near its row neighbours instead of leaving ~1,400 px of empty page under them.
test('Panel 3: the ten rungs sit in a closed disclosure titled in the owner\'s words, not in the panel body', async () => {
  const { domain, project } = await realInputs();
  const ladder = byId(renderPanels(domain, project)).ladder;
  const lists = findAll(ladder, hasClass('rung-list'));
  assert.equal(lists.length, 1, 'one ten-rung list');
  const disclosures = findAll(ladder, hasClass('disclosure'));
  const holder = disclosures.find((d) => findAll(d, hasClass('rung-list')).length === 1);
  assert.ok(holder, 'the ten-rung list is inside a disclosure');
  assert.equal(holder.getAttribute('open'), null, 'and the disclosure starts closed');
  const summary = findAll(holder, (el) => el.tagName === 'SUMMARY')[0];
  assert.equal(summary.textContent, `${TEN_RUNGS_TITLE} (10)`);
  assert.equal(TEN_RUNGS_TITLE, "The ten rungs, in the owner's words");
  assert.equal(findAll(lists[0], (el) => el.tagName === 'LI').length, 10, 'all ten rungs are listed');
  // Nothing outside the disclosures shows the rungs or repeats their heading.
  const outside = findAll(ladder, hasClass('panel-details'))[0];
  const rest = ladder.children.filter((c) => c !== outside);
  for (const c of rest) {
    assert.equal(findAll(c, hasClass('rung-list')).length, 0, 'no rung list outside the disclosures');
    assert.doesNotMatch(c.textContent, /The ten rungs, in the owner's words/, 'no heading left in the body');
  }
});

// Aleem's review of the running page (2026-11-17), point 2: the empty space moved to the second row, so
// Panel 6's gap list and Panel 5's source note are folded into closed disclosures, as the rungs were.
const panelChildren = (panel) => panel.children.filter((c) => !hasClass('panel-details')(c));
const firstDisclosure = (panel) => findAll(findAll(panel, hasClass('panel-details'))[0], hasClass('disclosure'))[0];
const summaryOf = (d) => findAll(d, (el) => el.tagName === 'SUMMARY')[0].textContent;

// The count is read from the data, not written in: seven fixed gaps, plus one for each story ticked
// ahead of the platform verifier. It was eight until the platform sync of 2026-11-24 recorded STORY-000
// at 5 of 6, matching its ticks; tests/panels-1-2-6.test.mjs keeps the "ahead" wording under a fixture.
test('Panel 6: every gap sits in the first closed disclosure, with the headline and four glance counts still visible', async () => {
  const { domain, project } = await realInputs();
  const gaps = byId(renderPanels(domain, project)).gaps;
  const holder = firstDisclosure(gaps);
  const ahead = ticksAheadOfVerifier(project.model.rows);
  const count = 7 + ahead.length;
  assert.equal(summaryOf(holder), `Things this console cannot show or claim (${count})`);
  assert.equal(holder.getAttribute('open'), null, 'the disclosure starts closed');
  assert.equal(findAll(findAll(holder, hasClass('gap-list'))[0], (el) => el.tagName === 'LI').length, count, 'every gap is listed');
  for (const a of ahead) assert.ok(holder.textContent.includes(`Your ticks are ahead of the platform verifier for ${a.id}`), a.id);
  for (const c of panelChildren(gaps)) assert.equal(findAll(c, hasClass('gap-list')).length, 0, 'no gap list outside the disclosures');
  assert.match(findAll(gaps, hasClass('panel-headline'))[0].textContent, new RegExp(`^${count} things this console cannot show or cannot claim`));
  assert.deepEqual(findAll(findAll(gaps, hasClass('glance'))[0], (el) => el.tagName === 'DT').map((dt) => dt.textContent),
    ['Endpoints with no usable response', 'Endpoints from the sync', 'Fields with no verified source', 'Ticks ahead of verifier']);
});

test('Panel 6: when the capability records cannot be used, that error stays visible above the folded gaps', async () => {
  const { domain, project } = await realInputs();
  const broken = { ...domain, snapshot: { ...domain.snapshot, sync: { ...domain.snapshot.sync,
    capabilities: { status: 'invalid', error: 'E', rows: [], size: 0 } } } };
  const gaps = byId(renderPanels(broken, project)).gaps;
  const visible = panelChildren(gaps).map((c) => c.textContent).join(' ');
  assert.match(visible, /The platform's capability records in its synced file could not be used, so no capability gap can be counted\./);
  const holder = firstDisclosure(gaps);
  assert.match(summaryOf(holder), /^Things this console cannot show or claim \(\d+\)$/);
  assert.equal(holder.getAttribute('open'), null);
  assert.doesNotMatch(holder.textContent, /could not be used/, 'the error is not folded away');
  // Original plain styling: a gap-list item as before the fold, never the red .error block (review, 2026-11-17).
  const items = panelChildren(gaps).flatMap((c) => findAll(c, (el) => el.tagName === 'LI'));
  assert.ok(items.some((li) => /could not be used/.test(li.textContent)), 'the sentence is a plain list item');
  assert.equal(findAll(gaps, hasClass('error')).filter((el) => /could not be used/.test(el.textContent)).length, 0, 'no red error styling');
});

test('Panel 5: the source note sits in the first closed disclosure, "Where these rows come from"', async () => {
  const { domain, project } = await realInputs();
  const gov = byId(renderPanels(domain, project)).governance;
  const holder = firstDisclosure(gov);
  assert.equal(summaryOf(holder), 'Where these rows come from');
  assert.equal(holder.getAttribute('open'), null, 'the disclosure starts closed');
  assert.match(holder.textContent, /The platform includes at most the 200 newest requests/);
  assert.match(holder.textContent, /The snapshot labels this section/);
  const visible = panelChildren(gov).map((c) => c.textContent).join(' ');
  assert.doesNotMatch(visible, /The platform includes at most the 200 newest requests|The snapshot labels this section/, 'the note is not also in the body');
});
