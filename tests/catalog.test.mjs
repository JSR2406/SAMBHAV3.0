import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import test from 'node:test';
import { createServer } from 'vite';

function verifyPostcss() {
  assert.equal(readFileSync('postcss.config.cjs', 'utf8'), 'module.exports = {\n  plugins: {\n    autoprefixer: {},\n  },\n};\n');
}
verifyPostcss();
test('PostCSS config contains only the static reviewed export', verifyPostcss);

const vite = await createServer({server:{middlewareMode:true},appType:'custom'});
try {
  const { events } = await vite.ssrLoadModule('/src/components/data/events.js');
  const { leaderboardData } = await vite.ssrLoadModule('/src/data/leaderboardData.js');
  test('unique positive event identifiers and complete display records', () => {
    assert.ok(events.length > 30);
    assert.equal(new Set(events.map(e=>e.id)).size, events.length);
    for (const e of events) {
      assert.ok(Number.isInteger(e.id) && e.id > 0);
      for (const k of ['title','description','image','date','time','organizer','venue','teamSize','registrationFee']) assert.ok(typeof e[k] === 'string' && e[k].trim(), `event ${e.id}: ${k}`);
      assert.ok(existsSync(e.image.replace(/^\//,'')), `poster for event ${e.id}`);
    }
  });
  test('historical registration URLs only have recognized HTTPS forms shape; not live validated', () => {
    for (const e of events) {
      if (!e.registrationLink) continue;
      const u = new URL(e.registrationLink);
      assert.equal(u.protocol,'https:');
      assert.ok((u.hostname === 'forms.gle' && /^\/[A-Za-z0-9_-]+$/.test(u.pathname)) || (u.hostname === 'docs.google.com' && u.pathname.startsWith('/forms/')));
      assert.equal(u.username,''); assert.equal(u.password,'');
    }
    const detail = readFileSync('src/components/EventDetails/Details.jsx','utf8');
    assert.ok(!detail.includes('event.registrationLink'));
    assert.match(detail,/Registration is unavailable/);
  });
  test('bundled leaderboard points are nonnegative and identities unique', () => {
    assert.equal(leaderboardData.length,8);
    assert.equal(new Set(leaderboardData.map(d=>d.id)).size,8);
    for (const d of leaderboardData) assert.ok(Number.isInteger(d.points) && d.points >= 0);
  });
  test('navigation, archive warning, and FAQ expose accessible control semantics', () => {
    const nav=readFileSync('src/components/Navbar/Navbar.jsx','utf8');
    for (const v of ['aria-expanded','aria-controls','Escape','NavLink']) assert.ok(nav.includes(v));
    assert.match(readFileSync('src/components/Layout/Layout.jsx','utf8'),/Skip to content/);
    assert.match(readFileSync('src/components/Faq/Faq.jsx','utf8'),/aria-expanded/);
    assert.match(readFileSync('src/components/Leaderboard/Leaderboard.jsx','utf8'),/Not a live scoreboard/);
    assert.ok(!readFileSync('src/components/Landingpage/Landingpage.jsx','utf8').includes('autoPlay'));
  });
  const React = (await import('react')).default;
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { MemoryRouter, Routes, Route } = await import('react-router-dom');
  const { default: Layout } = await vite.ssrLoadModule('/src/components/Layout/Layout.jsx');
  const { default: Details } = await vite.ssrLoadModule('/src/components/EventDetails/Details.jsx');
  const { default: Events } = await vite.ssrLoadModule('/src/components/Events/Events.jsx');
  function render(path) {
    const el = React.createElement;
    return renderToStaticMarkup(el(MemoryRouter, { initialEntries: [path] },
      el(Routes, null, el(Route, { path: '/', element: el(Layout) },
        el(Route,{path:'events',element:el(Events)}),
        el(Route,{path:'event-details/:id',element:el(Details)})))));
  }
  test('actual catalog render and every detail route without a registration action', () => {
    const catalog=render('/events');
    for(const e of events) {
      assert.ok(catalog.includes(`href="/event-details/${e.id}"`));
      const html=render(`/event-details/${e.id}`);
      assert.match(html,/Registration is unavailable/);
      assert.equal((html.match(/<nav[ >]/g)||[]).length,1);
      assert.ok(!html.includes('href="https://forms.gle'));
    }
    assert.match(render('/event-details/99999'),/Event Not Found/);
  });
  console.log(`Catalog: ${events.length} active records; leaderboard: ${leaderboardData.length} departments`);
} finally { await vite.close(); }
