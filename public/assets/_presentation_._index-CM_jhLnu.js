import{a as e}from"./rolldown-runtime-BWaJ3C7D.js";import{G as t,a as n}from"./components-BRno7RdY.js";import{T as r,h as i,o as a,p as o}from"./state-ChhK7tTK.js";import{t as s}from"./menu-_IuBjuFZ.js";import{t as c}from"./chunk-QDL4OWK4-CLfWR7hU.js";import{t as l}from"./deck-D-ynjgU7.js";import"./context-CTPXj4pV.js";import"./styles-epTo-Fka.js";import"./ui-DiFuRiyS.js";import{n as u}from"./emotion-react.browser.esm-BSmvw_3e.js";import{t as d}from"./chunk-EQTVDKVA-yuYJfKdP.js";var f=e(t(),1),p=(()=>{let e=(0,f.memo)(({children:e,...t})=>{let[n,r]=i(`hidden`,`tour_notes`,!0),o=(0,f.useCallback)((e=>((...t)=>r(e,...t))(e)),[n,r]);return u(c,{...a(t,{items:[{key:`shown`,label:`shown`},{key:`hidden`,label:`hidden`}],label:`Notes`,name:`ctl-notes`,onChange:o,size:`sm`,value:n})})});return e.displayName=`SpSegmented`,e})(),m=(()=>{let e=(0,f.memo)(({children:e,...t})=>{let n=o(`ref_tour_deck`),[r,s]=i(1,`tour_page`,!0),[c,d]=i(0,`tour_total`,!0),p=(0,f.useCallback)((e=>{(e=>s(e?.page))(e),(e=>d(e?.total))(e)}),[r,s,c,d]),m=(0,f.useCallback)((e=>(e=>d(e?.total))(e)),[c,d]),[h,g]=i(`hidden`,`tour_notes`,!0);return u(l,{...a(t,{defaultPage:1,id:`tour-deck`,label:`A tour of silverpoint`,markdown:`---
paginate: true
header: silverpoint · a tour
footer: silverpoint 0.11.2 · silverpointweb.vercel.app
---

<!-- _class: lead -->
<!-- _paginate: false -->

# silverpoint

Charts drawn like a Renaissance silverpoint

<!-- Welcome. This deck is itself a silverpoint deck: Marp Markdown drawn by SpDeck, with live charts in its fences. Press n to toggle these notes, o for the overview, f for full screen. -->

---

## The tour

1) What silverpoint is: grounds, ink and precision
2) The packages, and one chart in React, Vue and Angular
3) Reflex: the same library in Python
4) The 60 charts and the 38 UI components
5) Slide decks, from Marp Markdown
6) The MCP server and the skills
7) The embed engine and the hosts

<!-- Seven stops. Each list item is a fragment: the arrows reveal them one at a time. -->

---

## What silverpoint is

* A charting library whose visual language is historical drawing technique
* A middle-tone paper, a fine silver line, tone built from hatching, white for the live value
* Exact data, drawn ornament: the hand lives only in strokes that carry no data

\`\`\`silverpoint
{"chart": "line-chart", "props": {"title": "Hits per hour"}, "height": 220}
\`\`\`

<!-- Every encoded vertex is exact. Only frames, hatching and rules are inked by hand. -->

---

## Principles

* **Precision mode**: \`mode="precision"\` switches the inking off; it switches by itself under \`prefers-contrast\` and \`forced-colors\`
* **Deterministic**: no \`Math.random\` on the render path; the seed derives from the id
* **Accessible**: an accessible name, a hidden data table, keyboard exploration, announced readouts
* **Server-rendered**: React Server Components, \`@vue/server-renderer\`, \`@angular/ssr\`, no hydration mismatch
* **Pay for what you use**: one subpath per chart, a framework-free core under 45 kB

---

<!-- _ground: cyanotype -->

## The second ground: cyanotype

A contact print: a white, exact line on Prussian blue.

\`\`\`silverpoint
{"chart": "area-chart", "props": {"title": "Visits over the year"}, "height": 340}
\`\`\`

<!-- One directive moves this slide to cyanotype; its chart follows. Tone is hatch density on silverpoint, line weight on cyanotype. -->

---

<!-- _mode: precision -->

## Ink and precision

\`\`\`silverpoint
{"chart": "radar-chart", "props": {"title": "The same chart, with exact strokes"}, "height": 400}
\`\`\`

<!-- This slide sets the precision mode. No chart code changes between ink and precision. -->

---

## The packages: engine and adapters

| Package | Role |
|---|---|
| \`@silverpoint/core\` | The engine: geometry, scales, interaction; no DOM |
| \`@silverpoint/grounds\` | The grounds, their inkers and the stylesheets |
| \`@silverpoint/react\` | React 18.2+ and 19 |
| \`@silverpoint/vue\` | Vue 3.5 |
| \`@silverpoint/angular\` | Angular 21 and 22 |

<!-- Ten npm packages share one version. The adapters only translate the core's geometry, so the three render the same SVG, compared as trees in CI. -->

---

## The packages: optional

| Package | Role |
|---|---|
| \`@silverpoint/marp\` | Slide decks |
| \`@silverpoint/embed\` | Any chart, in any page or host |
| \`@silverpoint/mcp\` | The MCP server for agents |
| \`@silverpoint/fonts\` | EB Garamond, self-hosted |
| \`@silverpoint/tailwind\` | A Tailwind preset |

<!-- Install only what a page uses: one subpath per chart, tree-shakeable. -->

---

## React

\`\`\`tsx
import '@silverpoint/fonts/fonts.css';
import '@silverpoint/grounds/styles.css';
import { LineChart } from '@silverpoint/react/line-chart';

export function Hits({ data }) {
  return <LineChart data={data} xKey="hour" valueKey="hits" title="Hits per hour" />;
}
\`\`\`

* React 18.2+ and 19, React Server Components entry points
* The UI components on \`/ui\`, \`SpTimeline\` on \`/timeline\`, \`SpDeck\` on \`/deck\`

---

## Vue

\`\`\`html
<script setup lang="ts">
import '@silverpoint/fonts/fonts.css';
import '@silverpoint/grounds/styles.css';
import { SpLineChart } from '@silverpoint/vue/line-chart';
<\/script>

<template>
  <SpLineChart :data="data" x-key="hour" value-key="hits" title="Hits per hour" />
</template>
\`\`\`

* Vue 3.5, typed props and emits, \`v-model\` on every value
* Server rendering with \`@vue/server-renderer\`

---

## Angular

\`\`\`ts
import { Component } from '@angular/core';
import { SpLineChart } from '@silverpoint/angular/line-chart';

@Component({
  selector: 'app-hits',
  imports: [SpLineChart],
  template: \`<sp-line-chart [data]="data" xKey="hour" valueKey="hits" title="Hits per hour" />\`,
})
export class Hits { data = HITS; }
\`\`\`

* Angular 21 and 22: standalone, signal inputs, OnPush
* ControlValueAccessors on the form components, \`@angular/ssr\`

---

## Reflex: silverpoint in Python

* \`reflex-silverpoint-react\` wraps \`@silverpoint/react\` as a Reflex custom component
* The 60 charts, the Dashboard, the 38 UI components, the provider and the palettes
* The timeline and the slide decks (\`sp_deck\`), as Python builders with snake_case props
* Version 0.11.0 wraps \`@silverpoint/react\` 0.11.0

\`\`\`bash
pip install reflex-silverpoint-react
\`\`\`

<!-- The site you are on is built with it: a static Reflex export, no backend. -->

---

## Reflex: usage

\`\`\`python
import reflex as rx
from reflex_silverpoint_react import donut_chart, line_chart

def index() -> rx.Component:
    return rx.hstack(
        line_chart(data=HITS, x_key="hour", value_key="hits", title="Hits"),
        donut_chart(data=BUDGET, name_key="name", value_key="value", title="Budget"),
    )
\`\`\`

---

## Reflex: state and events

\`\`\`python
class Sales(rx.State):
    ground: str = "silverpoint"

    @rx.event
    def toggle(self):
        self.ground = "cyanotype" if self.ground == "silverpoint" else "silverpoint"

line_chart(data=HITS, x_key="hour", value_key="hits", ground=Sales.ground)
sp_button("Switch ground", on_click=Sales.toggle, variant="primary")
\`\`\`

---

## 60 charts in 9 families

| Family | Charts |
|---|---|
| Lines | line, step, sparkline rows, KPI card |
| Bars | bar, stacked, composed, waterfall, funnel, bullet… |
| Areas | area, range band, stream |
| Points & grids | scatter, bubble, heatmap, treemap, activity grid |
| Flows | sankey, chord ring |

---

## 60 charts in 9 families: the rest

| Family | Charts |
|---|---|
| Radial | donut, radar, gauge, meter, coxcomb, wind rose… |
| Distributions | histogram, ECDF, box plot, violin, ridgeline… |
| Hierarchies | waffle, marimekko, treemap, sunburst, tree… |
| Fields & networks | density bins, contour, Delaunay, network… |

---

<style scoped>
figure.sp-deck-chart { display: inline-block; vertical-align: top; margin: 0 16px 0 0; }
</style>

## The first catalog

\`\`\`silverpoint
{"chart": "stacked-bar-chart", "props": {"title": "Visits by channel"}, "width": 600, "height": 420}
\`\`\`

\`\`\`silverpoint
{"chart": "donut-chart", "props": {"title": "Budget"}, "width": 480, "height": 420}
\`\`\`

<!-- Bars, lines, areas, radial charts: the catalog of silverpoint 0.1 to 0.5. -->

---

<!-- _substrate: green -->

<style scoped>
figure.sp-deck-chart { display: inline-block; vertical-align: top; margin: 0 16px 0 0; }
</style>

## Distributions, whose statistics the core derives

\`\`\`silverpoint
{"chart": "box-plot-chart", "props": {"title": "Response times"}, "width": 540, "height": 420}
\`\`\`

\`\`\`silverpoint
{"chart": "ridgeline-chart", "props": {"title": "By weekday"}, "width": 540, "height": 420}
\`\`\`

<!-- The second catalog, silverpoint 0.6: histograms, box plots, violins, ridgelines and beeswarms. -->

---

<style scoped>
figure.sp-deck-chart { display: inline-block; vertical-align: top; margin: 0 16px 0 0; }
</style>

## Hierarchies and networks

\`\`\`silverpoint
{"chart": "sunburst-chart", "props": {"title": "Budget, drilled down"}, "width": 500, "height": 420}
\`\`\`

\`\`\`silverpoint
{"chart": "network-chart", "props": {"title": "A seeded force layout"}, "width": 580, "height": 420}
\`\`\`

<!-- Sunbursts and treemaps drill down under your control; the network is force-laid from a seed, so it is the same on server and client. -->

---

<!-- _ground: cyanotype -->

<style scoped>
figure.sp-deck-chart { display: inline-block; vertical-align: top; margin: 0 16px 0 0; }
</style>

## Fields and the radial family

\`\`\`silverpoint
{"chart": "contour-chart", "props": {"title": "Contours"}, "width": 560, "height": 420}
\`\`\`

\`\`\`silverpoint
{"chart": "wind-rose", "props": {"title": "Wind"}, "width": 520, "height": 420}
\`\`\`

---

## Components for the web: 38 UI components

* **17 form and display components**: button, input, checkbox, switch, slider, tabs, steps, card, tag, alert…
* **14 composed components**: table, pagination, statistic, descriptions, timeline list, collapse, result…
* **7 overlays** on the platform's own \`<dialog>\` and Popover API: modal, drawer, popover, tooltip, select, menu, toast
* A native control underneath every one: forms submit, the keyboard follows WAI-ARIA
* **6 palettes** named after drawing media: silverpoint, sanguine, sepia, iron gall, verdigris, indigo

<!-- Frames hand-drawn by each ground's own inker; precision mode switches the inking off for them too. Every control on this site is one of them. -->

---

<!-- _class: plate -->
<!-- _substrate: ochre -->

## Slide decks, from Marp Markdown

* \`SpDeck\` (\`sp_deck\` in Reflex) draws a Marp/Marpit deck in silverpoint
* Directives move a slide to another ground, substrate or mode
* List items are fragments; any other comment is a presenter note
* A \`silverpoint\` fence becomes a live chart inside a slide
* Server-rendered, keyboard and swipe, overview, full screen, print

<!-- This deck is one: the engine is @silverpoint/marp. The same Markdown runs in Marp CLI with silverpoint's theme or engine. -->

---

## Writing a deck

\`\`\`\`markdown
---
paginate: true
---

<!-- _ground: cyanotype -->

## A chart on cyanotype

\`\`\`silverpoint
{"chart": "bar-chart", "props": {"title": "Visits"}, "height": 400}
\`\`\`
\`\`\`\`

\`npm install @silverpoint/marp\` · \`pip install reflex-silverpoint-react\`

---

## Slide decks in code

\`\`\`tsx
import { SpDeck } from '@silverpoint/react/deck';
import markdown from './talk.md?raw';

<SpDeck markdown={markdown} defaultPage={1} showNotes />
\`\`\`

\`\`\`python
from reflex_silverpoint_react import sp_deck

sp_deck(TALK, default_page=1, show_notes=True, palette="iron_gall", id="talk")
\`\`\`

Vue: \`<SpDeck :markdown="markdown" v-model:page="page" />\` · Angular: \`<sp-deck [markdown]="markdown" />\`

---

## The MCP server

* A Model Context Protocol server that answers from the agent catalog
* Hosted at \`silverpointweb.vercel.app/mcp\`, or local with \`npx @silverpoint/mcp\`
* Read-only, no account: Claude, Claude Code, Cursor, VS Code

\`\`\`bash
claude mcp add --transport http silverpoint https://silverpointweb.vercel.app/mcp
\`\`\`

---

## The MCP server's 13 tools

| Tools | |
|---|---|
| \`get_version\` · \`search_catalog\` | The release and a search over everything |
| \`list_charts\` · \`get_chart\` · \`recommend_chart\` | Choosing a chart |
| \`list_components\` · \`get_component\` | The UI components |
| \`generate_code\` · \`validate_props\` · \`check_palette\` | Code for the four frameworks, checked |
| \`render_chart\` · \`validate_deck\` · \`render_deck\` | Canonical SVG renders and decks |

---

## Skills and plugins

* A **skill** is a folder of Markdown an agent loads on demand: a short \`SKILL.md\` and its references
* **silverpoint**: React, Vue and Angular; choosing a chart, components, grounds, palettes, dashboards, decks
* **reflex-silverpoint**: the Python builders, State patterns and events, the provider, decks in Reflex
* Each Claude Code plugin installs its skill and connects the hosted server in one step

\`\`\`text
/plugin marketplace add ecrespo/silverpoint
/plugin install silverpoint@silverpoint
\`\`\`

<!-- The site also publishes /llms.txt, /llms-full.txt and /agent-catalog.json, generated from the same catalog the MCP server reads. -->

---

<!-- _class: hatched -->

## The embed engine: \`@silverpoint/embed\`

* Any of the 60 charts from **one JSON spec**, outside React, Vue and Angular
* \`renderToSVG\` and \`renderToHTML\` with no DOM: on a server, in a workflow
* A framework-free client and the \`<silverpoint-chart>\` web component
* Four standalone files with \`integrity.json\`, served by you
* The host catalog with \`specFromTable\`, and a conformance kit

<!-- The same engine, the same picture: what a host draws is what the adapters draw. -->

---

## Embed in any page

\`\`\`html
<script src="/vendor/silverpoint-embed.full.js" crossorigin="anonymous"><\/script>

<silverpoint-chart>
  <script type="application/json">
    { "chart": "donut-chart", "props": { "title": "Budget" } }
  <\/script>
</silverpoint-chart>
\`\`\`

\`\`\`ts
import { renderToSVG, renderToHTML } from '@silverpoint/embed';

const svg = renderToSVG({ chart: 'line-chart', props: { title: 'Hits' } });
const page = renderToHTML({ chart: 'line-chart' }, { as: 'document' });
\`\`\`

---

## The hosts

| Kind | Host | How |
|---|---|---|
| BI | Power BI · Tableau · Apache Superset | a custom visual · viz extensions · plugins on the React adapter |
| Workflows | n8n · KNIME | a community node · view nodes through the Python package |
| CMS | Plone Volto · Plone Classic UI | a block · a Chart content type |
| Python | Python · Flask · Django | \`pip install silverpoint\`, \`[flask]\`, \`[django]\` |
| Notebooks | Jupyter · Databricks notebooks | a chart as a cell output, \`displayHTML\` |

<!-- Twelve hosts, every one released. Each has a guide on /docs/hosts. -->

---

## From Python, without a framework

\`\`\`python
import silverpoint  # df: a pandas DataFrame with team and wins

chart = silverpoint.bar_chart(df, x="team", value="wins", orientation="rows", title="Wins")

chart.to_html()   # a complete, self-contained page
chart.to_svg()    # the library's renderToSVG bytes
\`\`\`

\`\`\`silverpoint
{"chart": "bar-chart", "props": {"title": "Wins", "orientation": "rows"}, "height": 150}
\`\`\`

---

<!-- _class: lead invert -->

# Thank you

silverpointweb.vercel.app · github.com/ecrespo/silverpoint

\`npm install @silverpoint/react\` · \`pip install silverpoint\`

<!-- Made by Ernesto Crespo, under the MIT license. -->
`,onPageChange:p,onReady:m,ref:n,showNotes:h?.valueOf?.()===`shown`.valueOf?.()})})});return e.displayName=`SpDeck`,e})(),h=(()=>{let e=(0,f.memo)(({children:e})=>{let[t,n]=i(1,`tour_page`,!0);return JSON.stringify(t)});return e.displayName=`Bare`,e})(),g=(()=>{let e=(0,f.memo)(({children:e})=>{let[t,n]=i(0,`tour_total`,!0);return JSON.stringify(t)});return e.displayName=`Bare`,e})();function _(){let e=o(`ref_tour_download`),t=o(`ref_tour_decks`),n=o(`ref_main`),i=o(`ref_site_version`);return u(f.Fragment,{},u(`div`,{className:`spw-site`},u(r,{className:`spw-skip`,to:`#main`},`Skip to content`),u(`header`,{className:`spw-header`},u(r,{className:`spw-brand`,to:`/`},u(`svg`,{"aria-hidden":`true`,className:`spw-mark`,height:`26`,viewBox:`0 0 32 32`,width:`26`},u(`g`,{stroke:`currentColor`},u(`line`,{css:{strokeWidth:`0.8`},x1:`4.75`,x2:`18.25`,y1:`13.75`,y2:`27.25`}),u(`line`,{css:{strokeWidth:`0.8`},x1:`7.00`,x2:`20.50`,y1:`11.50`,y2:`25.00`}),u(`line`,{css:{strokeWidth:`0.8`},x1:`9.25`,x2:`22.75`,y1:`9.25`,y2:`22.75`}),u(`line`,{css:{strokeWidth:`0.8`},x1:`11.50`,x2:`25.00`,y1:`7.00`,y2:`20.50`}),u(`line`,{css:{strokeWidth:`0.8`},x1:`13.75`,x2:`27.25`,y1:`4.75`,y2:`18.25`})),u(`path`,{css:{fill:`none`,stroke:`currentColor`,strokeWidth:`1.1`},d:`M16 2.5 C22 8.4 25.6 12 29.5 16 C23.4 22 20 25.6 16 29.5 C10.1 23.6 6.4 20 2.5 16 C8.6 10 12 6.4 16 2.5Z`}),u(`circle`,{css:{fill:`#fff`,stroke:`currentColor`,strokeWidth:`1.1`},cx:`16`,cy:`16`,r:`3.2`})),u(`span`,{className:`spw-brand-name`},`silverpoint`)),u(`nav`,{"aria-label":`Main`,className:`spw-nav`},u(r,{to:`/docs`},`Docs`),u(r,{to:`/tutorials`},`Tutorials`),u(r,{to:`/gallery`},`Gallery`),u(r,{to:`/charts`},`Charts`),u(r,{to:`/components`},`Components`),u(r,{to:`/docs/dashboard`},`Dashboard`),u(r,{to:`/docs/ai`},`Use with AI`),u(r,{to:`/packages`},`Packages`),u(r,{to:`/versions`},`Versions`),u(r,{to:`/support`},`Report a bug`)),u(`div`,{className:`spw-header-tools`},u(`details`,{className:`spw-version`},u(`summary`,{className:`spw-version-summary`},`v0.11.2`,u(`small`,{},` latest`)),u(`div`,{className:`spw-version-menu`},u(r,{to:`/versions#v0-11-2`},u(`span`,{},`v0.11.2`),u(`small`,{},`2026-11-28`)),u(r,{to:`/versions#v0-11-1`},u(`span`,{},`v0.11.1`),u(`small`,{},`2026-11-21`)),u(r,{to:`/versions#v0-11-0`},u(`span`,{},`v0.11.0`),u(`small`,{},`2026-11-21`)),u(r,{to:`/versions#v0-10-1`},u(`span`,{},`v0.10.1`),u(`small`,{},`2026-11-15`)),u(r,{to:`/versions#v0-10-0`},u(`span`,{},`v0.10.0`),u(`small`,{},`2026-11-15`)),u(r,{to:`/versions#v0-9-2`},u(`span`,{},`v0.9.2`),u(`small`,{},`2026-11-01`)),u(r,{to:`/versions#v0-9-1`},u(`span`,{},`v0.9.1`),u(`small`,{},`2026-11-01`)),u(r,{to:`/versions#v0-9-0`},u(`span`,{},`v0.9.0`),u(`small`,{},`2026-11-01`)),u(r,{to:`/versions#v0-8-0`},u(`span`,{},`v0.8.0`),u(`small`,{},`2026-10-21`)),u(r,{to:`/versions#v0-7-0`},u(`span`,{},`v0.7.0`),u(`small`,{},`2026-10-20`)),u(r,{to:`/versions#v0-6-0`},u(`span`,{},`v0.6.0`),u(`small`,{},`2026-10-10`)),u(r,{to:`/versions#v0-3-0`},u(`span`,{},`v0.3.0`),u(`small`,{},`2026-09-30`)),u(r,{to:`/versions#v0-2-0`},u(`span`,{},`v0.2.0`),u(`small`,{},`2026-09-26`)),u(r,{to:`/versions#v0-1-1`},u(`span`,{},`v0.1.1`),u(`small`,{},`2026-09-25`)),u(r,{to:`/versions#v0-1-0`},u(`span`,{},`v0.1.0`),u(`small`,{},`2026-09-25`)),u(r,{rel:`noopener noreferrer`,target:`_blank`,to:`https://github.com/ecrespo/silverpoint/releases`},`All releases on GitHub ↗`))),u(r,{"aria-label":`silverpoint on GitHub`,className:`spw-icon-link`,rel:`noopener noreferrer`,target:`_blank`,to:`https://github.com/ecrespo/silverpoint`},u(`svg`,{"aria-hidden":`true`,className:`spw-gh`,css:{fill:`currentColor`},height:`20`,viewBox:`0 0 16 16`,width:`20`},u(`path`,{d:`M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z`}))),u(r,{"aria-label":`silverpoint on npm`,className:`spw-icon-link`,rel:`noopener noreferrer`,target:`_blank`,to:`https://www.npmjs.com/search?q=silverpoint`},u(`span`,{className:`spw-npm`},`npm`))),u(`details`,{className:`spw-burger`},u(`summary`,{"aria-label":`Menu`},u(s,{size:22})),u(`nav`,{},u(r,{to:`/docs`},`Docs`),u(r,{to:`/tutorials`},`Tutorials`),u(r,{to:`/gallery`},`Gallery`),u(r,{to:`/charts`},`Charts`),u(r,{to:`/components`},`Components`),u(r,{to:`/docs/dashboard`},`Dashboard`),u(r,{to:`/docs/ai`},`Use with AI`),u(r,{to:`/packages`},`Packages`),u(r,{to:`/versions`},`Versions`),u(r,{to:`/support`},`Report a bug`)))),u(`main`,{className:`spw-main spw-main-wide`,id:`main`,ref:n},u(`section`,{className:`spw-home-section`},u(`p`,{className:`spw-eyebrow`},`Presentation · Marp`),u(`h1`,{},`A tour of silverpoint`),u(`p`,{className:`spw-lede`},`The whole library in one Marp deck: what silverpoint is, its packages, the React, Vue and Angular adapters, the Reflex component, the charts and UI components, slide decks, the MCP server and skills, and the embed engine with its hosts. The deck is drawn by `,u(`code`,{},`sp_deck`),` from plain Markdown; its charts are live. Click into it, then use the arrows; `,u(`code`,{},`o`),` opens the overview, `,u(`code`,{},`f`),` full screen and `,u(`code`,{},`n`),` the presenter notes.`),u(`div`,{className:`spw-controls`},u(`div`,{className:`spw-choice`},u(`span`,{"aria-hidden":`true`,className:`spw-choice-label`},`Notes`),u(p,{}))),u(`div`,{className:`spw-deck-wrap spw-tour-deck`},u(m,{})),u(`p`,{className:`spw-small`},`Slide `,u(`code`,{},u(h,{})),` of `,u(`code`,{},u(g,{}))),u(`div`,{className:`spw-row`},u(d,{href:`/decks/silverpoint-tour.md`,id:`tour-download`,ref:e,size:`sm`},`Download the Markdown`),u(d,{href:`/docs/decks`,id:`tour-decks`,ref:t,size:`sm`},`Write your own deck`)))),u(`footer`,{className:`spw-footer`},u(`div`,{className:`spw-footer-grid`},u(`div`,{},u(`p`,{className:`spw-footer-brand`},u(`svg`,{"aria-hidden":`true`,className:`spw-mark`,height:`22`,viewBox:`0 0 32 32`,width:`22`},u(`g`,{stroke:`currentColor`},u(`line`,{css:{strokeWidth:`0.8`},x1:`4.75`,x2:`18.25`,y1:`13.75`,y2:`27.25`}),u(`line`,{css:{strokeWidth:`0.8`},x1:`7.00`,x2:`20.50`,y1:`11.50`,y2:`25.00`}),u(`line`,{css:{strokeWidth:`0.8`},x1:`9.25`,x2:`22.75`,y1:`9.25`,y2:`22.75`}),u(`line`,{css:{strokeWidth:`0.8`},x1:`11.50`,x2:`25.00`,y1:`7.00`,y2:`20.50`}),u(`line`,{css:{strokeWidth:`0.8`},x1:`13.75`,x2:`27.25`,y1:`4.75`,y2:`18.25`})),u(`path`,{css:{fill:`none`,stroke:`currentColor`,strokeWidth:`1.1`},d:`M16 2.5 C22 8.4 25.6 12 29.5 16 C23.4 22 20 25.6 16 29.5 C10.1 23.6 6.4 20 2.5 16 C8.6 10 12 6.4 16 2.5Z`}),u(`circle`,{css:{fill:`#fff`,stroke:`currentColor`,strokeWidth:`1.1`},cx:`16`,cy:`16`,r:`3.2`})),u(`strong`,{},` silverpoint`)),u(`p`,{},`Charts and UI components for React, Vue and Angular whose visual language is historical drawing technique.`),u(`p`,{},`Developed by `,u(r,{rel:`noopener noreferrer`,target:`_blank`,to:`https://www.seraph.to/`},`Ernesto Crespo`),` · `,u(r,{rel:`noopener noreferrer`,target:`_blank`,to:`https://www.seraph.to/`},`seraph.to`),` · `,u(r,{rel:`noopener noreferrer`,target:`_blank`,to:`https://github.com/ecrespo`},`@ecrespo`)),u(`p`,{},u(r,{rel:`noopener noreferrer`,target:`_blank`,to:`https://github.com/ecrespo/silverpoint/blob/main/LICENSE`},`MIT License`),` · Typeface: EB Garamond, SIL Open Font License`)),u(`div`,{},u(`h4`,{},`Library`),u(r,{rel:`noopener noreferrer`,target:`_blank`,to:`https://github.com/ecrespo/silverpoint`},`GitHub repository`),u(r,{rel:`noopener noreferrer`,target:`_blank`,to:`https://www.npmjs.com/search?q=silverpoint`},`npm packages`),u(r,{rel:`noopener noreferrer`,target:`_blank`,to:`https://github.com/ecrespo/silverpoint/releases`},`Releases`),u(r,{rel:`noopener noreferrer`,target:`_blank`,to:`https://github.com/ecrespo/silverpoint/tree/main/specs`},`Specifications`)),u(`div`,{},u(`h4`,{},`Reflex`),u(r,{rel:`noopener noreferrer`,target:`_blank`,to:`https://github.com/ecrespo/reflex-silverpoint-react`},`reflex-silverpoint-react`),u(r,{rel:`noopener noreferrer`,target:`_blank`,to:`https://pypi.org/project/reflex-silverpoint-react/`},`on PyPI`),u(r,{to:`/docs/reflex`},`Reflex quickstart`)),u(`div`,{},u(`h4`,{},`Help`),u(r,{to:`/support`},`Report a bug`),u(r,{rel:`noopener noreferrer`,target:`_blank`,to:`https://github.com/ecrespo/silverpoint/issues`},`Open issues`),u(r,{to:`/versions`},`Versions`),u(r,{rel:`noopener noreferrer`,target:`_blank`,to:`https://github.com/ecrespo/silverpoint_web`},`Source of this site`))),u(`p`,{className:`spw-footer-note`},`This site is built with Reflex and `,u(r,{rel:`noopener noreferrer`,target:`_blank`,to:`https://github.com/ecrespo/reflex-silverpoint-react`},`reflex-silverpoint-react`),` 0.11.0: every chart and every control on it is live silverpoint, drawn by @silverpoint/react 0.11.0. Site version `,u(r,{id:`site-version`,ref:i,rel:`noopener noreferrer`,target:`_blank`,to:`https://github.com/ecrespo/silverpoint_web/releases/tag/v1.0`},`1.0`),`.`))),u(`title`,{},`A tour of silverpoint · presentation`),u(`meta`,{content:`A Marp presentation of silverpoint drawn by its own deck component: the library, React, Vue, Angular and Reflex, the charts and UI components, slide decks, the MCP server and skills, and the embed engine and its hosts.`,name:`description`}),u(`meta`,{content:`favicon.ico`,property:`og:image`}))}_.displayName=`Component(presentation)`;var v=n(_);export{v as default};