#!/usr/bin/env node
// Renders every available skill of the catalogue with every select value, in
// both languages, optional fields filled and empty, and fails on what a broken
// template produces: a leftover {{, a "references/" pointer, a description over
// 1024 characters, and, for the market study, a missing or foreign research mode
// marker (site-ai-gmented-v2#408). Run from the repository root:
//   node bin/render-check.mjs
import { readFileSync } from 'node:fs';
import { render } from '../js/template-engine.js';

const root = new URL('../', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const LONG_ORG = 'Direction de la transformation numérique et de l’innovation produit, Acme Groupe SA';

// The exact heading sentence of each research mode (CA-04), per language.
const MARKERS = {
  fr: {
    web: 'Comment : recherche web, une source après l\'autre.',
    agents: 'Annonce le coût avant de lancer.',
    provided: 'Comment : seulement les documents fournis.',
  },
  en: {
    web: 'How: web search, one source after another.',
    agents: 'Announce the cost before launching.',
    provided: 'How: only the documents the user provides.',
  },
};

const failures = [];
let renders = 0;

function varsFor(manifest, lang, filled, overrides) {
  const vars = {};
  for (const q of manifest.steps.flatMap((s) => s.questions)) {
    if (q.type === 'select') {
      const value = overrides[q.id] ?? (q.options.find((o) => o.default) || q.options[0]).value;
      const opt = q.options.find((o) => o.value === value);
      vars[q.variable] = opt.label[lang];
      vars[`${q.variable}_${value}`] = true;
    } else if (q.type === 'multiselect') {
      const chosen = overrides[q.id] ?? (filled ? q.options.map((o) => o.value) : []);
      vars[q.variable] = chosen.map((v) => q.options.find((o) => o.value === v).label[lang]);
      for (const v of chosen) vars[`${q.variable}_${v}`] = true;
    } else if (!q.optional || filled) {
      vars[q.variable] = q.id === 'organization' ? LONG_ORG : `sample ${q.id}\nsecond line`;
    } else {
      vars[q.variable] = '';
    }
  }
  return vars;
}

function check(id, lang, label, out) {
  renders += 1;
  const where = `${id} [${lang}] ${label}`;
  if (out.includes('{{')) failures.push(`${where}: leftover {{`);
  if (out.includes('references/')) failures.push(`${where}: references/ pointer`);
  const fm = out.match(/^---\n([\s\S]*?)\n---/);
  if (!fm) { failures.push(`${where}: no frontmatter`); return; }
  const desc = fm[1].split(/\ndescription:/)[1];
  if (!desc) { failures.push(`${where}: no description`); return; }
  const text = desc.replace(/^\s*>-?\s*/, '').replace(/\s+/g, ' ').trim();
  if (text.length > 1024) failures.push(`${where}: description is ${text.length} characters`);
}

const catalog = JSON.parse(read('skills/catalog.json'));
for (const skill of catalog.skills.filter((s) => s.available)) {
  const manifest = JSON.parse(read(`skills/${skill.id}/manifest.json`));
  const selects = manifest.steps.flatMap((s) => s.questions).filter((q) => q.type === 'select');
  for (const lang of ['fr', 'en']) {
    const template = read(`skills/${skill.id}/template.${lang}.md`);
    const meta = read(`skills/${skill.id}/meta-prompt.${lang}.md`);
    for (const filled of [true, false]) {
      // the defaults, then each value of each select on its own
      const cases = [{}];
      for (const q of selects) for (const o of q.options) cases.push({ [q.id]: o.value });
      for (const overrides of cases) {
        const vars = varsFor(manifest, lang, filled, overrides);
        const out = render(template, vars);
        const label = `${filled ? 'filled' : 'empty'} ${JSON.stringify(overrides)}`;
        check(skill.id, lang, label, out);
        const prompt = render(meta, { ...vars, base_skill: out, answers_summary: '- sample' });
        if (prompt.replace(out, '').includes('{{')) failures.push(`${skill.id} [${lang}] meta-prompt: leftover {{`);
        if (skill.id === 'product-idea-audit') {
          const mode = overrides.research_mode ?? 'web';
          for (const [m, marker] of Object.entries(MARKERS[lang])) {
            const has = out.includes(marker);
            if (m === mode && !has) failures.push(`${skill.id} [${lang}] ${label}: marker of ${m} missing`);
            if (m !== mode && has) failures.push(`${skill.id} [${lang}] ${label}: marker of ${m} present in mode ${mode}`);
          }
          if (!out.includes('f3a395895db48e8c2c1f8e84c67321d8b68d99d5')) failures.push(`${skill.id} [${lang}] ${label}: source commit missing`);
          if (!out.includes('licensed under CC BY 4.0')) failures.push(`${skill.id} [${lang}] ${label}: credit line missing`);
          if (!/^name: product-idea-audit$/m.test(out)) failures.push(`${skill.id} [${lang}] ${label}: name`);
        }
      }
    }
  }
}

if (failures.length) {
  console.error(failures.join('\n'));
  console.error(`render-check: ${failures.length} failure(s) in ${renders} renders`);
  process.exit(1);
}
console.log(`render-check: ${renders} renders, no failure`);
