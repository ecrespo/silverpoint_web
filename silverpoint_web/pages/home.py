"""The landing page."""

import re
from typing import Any

import reflex as rx
from reflex_silverpoint_react import (
    CHARTS,
    FAMILIES,
    UI_COMPONENTS,
    ChartInfo,
    area_chart,
    chart_by_slug,
    donut_chart,
    gauge_arc,
    kpi_card,
    line_chart,
    radar_chart,
    sp_alert,
    sp_button,
    sp_card,
    sp_deck,
    sp_progress,
    sp_segmented,
    sp_steps,
    sp_switch,
    sp_tag,
    step_item,
    ui_item,
    wind_rose,
)

from .. import agent
from .. import composed_code as cc
from .. import datasets as ds
from .. import deck_examples as dx
from .. import embed_examples as ex
from .. import host_examples as hx
from .. import reflex_only as ro
from .. import site_data as sd
from .. import ui_examples as ux
from ..components.layout import shell_page
from ..components.ui import code_block, ext_link, framework_tabs, github_icon, shell
from ..examples import live_props
from . import presentation as pr

QUICK = {
    "react": """import '@silverpoint/fonts/fonts.css';
import '@silverpoint/grounds/styles.css';
import { LineChart } from '@silverpoint/react/line-chart';

<LineChart data={data} xKey="hour" valueKey="hits" title="Hits per hour" />""",
    "vue": """<script setup lang="ts">
import '@silverpoint/fonts/fonts.css';
import '@silverpoint/grounds/styles.css';
import { SpLineChart } from '@silverpoint/vue/line-chart';
</script>

<SpLineChart :data="data" x-key="hour" value-key="hits" title="Hits per hour" />""",
    "angular": """import { SpLineChart } from '@silverpoint/angular/line-chart';

@Component({
  imports: [SpLineChart],
  template: `<sp-line-chart [data]="data" xKey="hour" valueKey="hits" title="Hits per hour" />`,
})""",
    "reflex": """from reflex_silverpoint_react import line_chart

line_chart(data=DATA, x_key="hour", value_key="hits", title="Hits per hour")""",
}

FEATURES: tuple[tuple[str, str, str], ...] = (
    (
        "ruler",
        "Exact data, drawn ornament",
        "The hand irregularity lives only in strokes that carry no data. Every encoded vertex is exact.",
    ),
    (
        "scan-eye",
        "A precision mode",
        'mode="precision" switches the inking off. Charts switch by themselves under prefers-contrast and forced-colors.',
    ),
    (
        "sprout",
        "Deterministic",
        "No Math.random on the render path: the seed derives from the id, so the same props draw the same strokes, on server and client.",
    ),
    (
        "accessibility",
        "Accessible",
        "An accessible name and description, a hidden data table, keyboard exploration and announced readouts.",
    ),
    (
        "server",
        "Server-rendered",
        "React Server Components, @vue/server-renderer and @angular/ssr, hydrating without a mismatch.",
    ),
    (
        "package",
        "Pay for what you use",
        "One subpath per chart, a framework-free core, tree-shakeable. The core's full bundle stays under 45 kB.",
    ),
)


#: The families of the second catalog (silverpoint 0.6), and its charts.
NEW_FAMILIES = ("Distributions & comparisons", "Hierarchies & dimensions", "Fields & networks")
NEW_IN_0_6 = [c for c in CHARTS if c.family in NEW_FAMILIES]


#: The host integrations of the agent catalog, and how the home page names their kinds.
HOSTS: list[dict[str, str]] = agent.load_catalog()["hosts"]
HOST_KINDS: dict[str, str] = {
    "bi": "BI",
    "workflow": "Workflows",
    "cms": "CMS",
    "language": "Python",
    "web": "Web frameworks",
    "notebook": "Notebooks",
}
#: Every UI component: the form and display ones, and the composed components and overlays of 0.7.
ALL_UI = len(UI_COMPONENTS) + len(cc.REFERENCE)


def chart(slug: str) -> ChartInfo:
    """The catalog's chart with that slug; the home page only names charts that exist."""
    info = chart_by_slug(slug)
    if info is None:
        raise KeyError(slug)
    return info


def hero_panel() -> rx.Component:
    return rx.el.div(
        rx.el.div(kpi_card(**live_props(chart("kpi-card")), height=110), class_name="spw-hero-a"),
        rx.el.div(
            gauge_arc(percent=72, caption="Capacity used", title="Capacity", height=110),
            class_name="spw-hero-b",
        ),
        rx.el.div(line_chart(**live_props(chart("line-chart")), height=150), class_name="spw-hero-c"),
        class_name="spw-hero-panel",
    )


def ui_showcase(ground: str, substrate: str) -> rx.Component:
    """A small settings card made of the UI components, on one ground."""
    props: dict[str, Any] = {"ground": ground}
    key = ground[:2]
    return ux.panel(
        sp_card(
            sp_segmented(
                items=[ui_item("day", "Day"), ui_item("week", "Week"), ui_item("month", "Month")],
                label="Period",
                name="period",
                default_value="week",
                size="sm",
                id=f"home-{key}-period",
                **props,
            ),
            sp_switch(label="Precision", name="precision", size="sm", id=f"home-{key}-switch", **props),
            sp_progress(label="Upload", value=64, size="sm", id=f"home-{key}-progress", **props),
            sp_steps(
                items=[step_item("draw", "Draw"), step_item("ink", "Ink"), step_item("ship", "Ship")],
                current=1,
                label="Release",
                size="sm",
                id=f"home-{key}-steps",
                **props,
            ),
            sp_alert(
                "Every package reached npm.",
                kind="success",
                title="Published",
                size="sm",
                id=f"home-{key}-alert",
                **props,
            ),
            title=ground,
            extra=sp_tag(substrate, tone=2, size="sm", id=f"home-{key}-tag", **props),
            footer=sp_button(
                "Save", type="submit", variant="primary", size="sm", id=f"home-{key}-save", **props
            ),
            id=f"home-{key}-card",
            **props,
        ),
        ground=ground,
        substrate=substrate,
    )


def host_card(host: dict[str, str]) -> rx.Component:
    guide = hx.page_for(host["id"])
    return rx.el.div(
        rx.el.p(HOST_KINDS.get(host["kind"], host["kind"]), class_name="spw-eyebrow"),
        rx.el.h3(host["name"]),
        rx.el.p(rx.el.code(host["package"]), class_name="spw-small"),
        rx.el.p(re.sub(r"\s*\((?:DD|REQ)-\d+\)", "", host["summary"]), class_name="spw-small"),
        rx.el.a("Guide →", href=guide) if guide else ext_link("Repository →", host["repository"]),
        class_name="spw-card spw-host-card",
    )


def stat(value: str, label: str, href: str) -> rx.Component:
    return rx.el.a(rx.el.strong(value), rx.el.span(label), href=href, class_name="spw-stat")


def framework_card(fw: sd.Framework) -> rx.Component:
    return rx.el.div(
        rx.el.h3(fw.label),
        rx.el.p(rx.el.code(fw.prefix), " · ", fw.peers, class_name="spw-muted"),
        shell(fw.install),
        rx.el.p(fw.integration, class_name="spw-small"),
        rx.el.a(f"{fw.label} guide →", href=f"/docs/{fw.key}"),
        class_name="spw-card spw-fw-card",
    )


def teaser(slug: str, **extra) -> rx.Component:
    info = chart(slug)
    props = live_props(info)
    props.update(extra)
    return rx.el.a(
        info.factory(**props), href=f"/charts/{slug}", class_name="spw-teaser", aria_label=info.chart
    )


def index() -> rx.Component:
    return shell_page(
        rx.el.section(
            rx.el.div(
                rx.el.p(
                    f"v{sd.LATEST.version} · {sd.LICENSE} · React · Vue · Angular · Reflex",
                    class_name="spw-eyebrow",
                ),
                rx.el.h1("Charts drawn in silverpoint", class_name="spw-hero-title"),
                rx.el.p(
                    "A charting library whose visual language is historical drawing technique. The first ground "
                    "reproduces Renaissance silverpoint: a prepared middle-tone substrate, a fine silver line, tone "
                    "built from hatching, and white heightening reserved for the live value. The second, cyanotype, "
                    "prints a white line on Prussian blue. Since 0.3 the same hand draws buttons, inputs, tabs and "
                    "alerts too, 0.6 adds a second catalog — distributions, hierarchies, fields and networks — and "
                    "0.7 palettes, overlays and a timeline.",
                    class_name="spw-hero-lede",
                ),
                rx.el.div(
                    sp_button("Get started", href="/docs", variant="primary", id="hero-start"),
                    sp_button("Browse the gallery", href="/gallery", id="hero-gallery"),
                    ext_link(
                        rx.fragment(github_icon(16), " GitHub"),
                        sd.REPO,
                        class_name="spw-button spw-button-ghost",
                    ),
                    class_name="spw-row",
                ),
                class_name="spw-hero-text",
            ),
            hero_panel(),
            class_name="spw-hero",
        ),
        rx.el.div(
            stat(str(len(CHARTS)), "charts enabled", "/charts"),
            stat(str(len(FAMILIES)), "families", "/gallery"),
            stat(str(ALL_UI), "UI components", "/components"),
            stat("3 + 1", "frameworks + Reflex", "/docs/installation"),
            stat(str(len(HOSTS)), "host integrations", "#hosts"),
            stat("2", "grounds · 4 substrates", "/docs/grounds"),
            stat(str(len(sd.PACKAGES)), "npm packages", "/packages"),
            stat(f"v{sd.LATEST.version}", sd.LATEST.date, "/versions"),
            class_name="spw-stats spw-stats-home",
        ),
        rx.el.section(
            rx.el.div(
                rx.el.div(
                    sp_tag("presentation", tone=4, id="home-tour-new"),
                    rx.el.h2("A tour of silverpoint, as a Marp deck"),
                    rx.el.p(
                        f"{len(pr.CHAPTERS)} chapters in one presentation written in Marp Markdown and drawn by the "
                        "library's own deck component, with live charts in its slides. Present it, or download the "
                        "Markdown and make it yours.",
                    ),
                    rx.el.div(
                        sp_button("Open the presentation", href=pr.ROUTE, variant="primary", id="home-tour"),
                        sp_button("Download the Markdown", href=pr.TOUR_URL, id="home-tour-md"),
                        class_name="spw-row",
                    ),
                ),
                rx.el.ol(*[rx.el.li(chapter) for chapter in pr.CHAPTERS], class_name="spw-tour-chapters"),
                class_name="spw-split",
            ),
            class_name="spw-home-section",
        ),
        rx.el.section(
            rx.el.h2("One chart, four frameworks"),
            rx.el.p(
                f"{len(sd.PACKAGES)} npm packages share one version. The engine, @silverpoint/core, computes every "
                "scale and arc; the "
                "adapters only translate its geometry into JSX, Vue nodes or Angular templates, so the three render the "
                "same SVG, compared as trees in CI.",
                class_name="spw-lede",
            ),
            rx.el.div(*[framework_card(fw) for fw in sd.FRAMEWORKS], class_name="spw-grid spw-grid-4"),
            framework_tabs(QUICK),
            class_name="spw-home-section",
        ),
        rx.el.section(
            rx.el.h2("From the gallery"),
            rx.el.div(
                teaser("donut-chart"),
                teaser("radar-chart"),
                teaser("wind-rose", ground="cyanotype"),
                teaser("area-chart", substrate="green"),
                teaser("sankey-chart"),
                teaser("volvelle-chart", substrate="ochre"),
                class_name="spw-grid",
            ),
            rx.el.a(f"See all {len(CHARTS)} charts →", href="/gallery", class_name="spw-more"),
            class_name="spw-home-section",
        ),
        rx.el.section(
            sp_tag("new in 0.11", tone=4, id="home-embed-new"),
            rx.el.h2("Any chart, in any page"),
            rx.el.p(
                "@silverpoint/embed draws any of the 60 charts from one JSON spec, with no framework: a "
                "<silverpoint-chart> element and one standalone file you serve yourself for a plain page, "
                "renderToSVG and renderToHTML on a server or in a workflow, and the host catalog for BI tools, "
                "notebooks and CMSs; from Python, pip install silverpoint draws it in Jupyter, Databricks, Flask and "
                "Django. The same engine, the same picture. The page below is plain HTML in a sandboxed "
                "frame.",
                class_name="spw-lede",
            ),
            rx.el.iframe(
                src=ex.DEMO_URL,
                title="Three silverpoint charts drawn by @silverpoint/embed in a plain page",
                sandbox="allow-scripts",
                loading="lazy",
                class_name="spw-embed-frame",
            ),
            rx.el.div(
                sp_button("Embed in any page", href="/docs/embed", size="sm", id="home-embed"),
                sp_button("From Python", href="/docs/python", size="sm", id="home-python"),
                class_name="spw-row",
            ),
            class_name="spw-home-section",
        ),
        rx.el.section(
            sp_tag("new in 0.11.2", tone=4, id="home-hosts-new"),
            rx.el.h2(f"Where silverpoint draws: {len(HOSTS)} hosts"),
            rx.el.p(
                "Beyond React, Vue, Angular and Reflex, the same charts draw inside the tools where data already "
                f"lives: {len({h['kind'] for h in HOSTS})} kinds of host, every integration released, each built on "
                "@silverpoint/embed, the React adapter or the Python package, with a guide for each.",
                class_name="spw-lede",
            ),
            rx.el.div(*[host_card(host) for host in HOSTS], class_name="spw-grid spw-grid-4"),
            id="hosts",
            class_name="spw-home-section",
        ),
        rx.el.section(
            sp_tag("new in 0.9", tone=4, id="home-deck-new"),
            rx.el.h2("Slide decks, from Markdown"),
            rx.el.p(
                "SpDeck draws a Marp presentation in silverpoint: the theme on the library's grounds and substrates, "
                "one directive to move a slide to cyanotype or to precision, fragments and presenter notes, and a "
                "silverpoint fence that becomes a live chart inside a slide. Server-rendered, in React, Vue, Angular "
                "and Python. Click into the deck and use the arrows.",
                class_name="spw-lede",
            ),
            rx.el.div(
                sp_deck(dx.HOME_DECK, default_page=1, label="silverpoint slide decks", id="home-deck"),
                class_name="spw-deck-wrap spw-home-deck",
            ),
            rx.el.div(
                sp_button("Slide decks", href="/docs/decks", size="sm", id="home-decks"),
                class_name="spw-row",
            ),
            class_name="spw-home-section",
        ),
        rx.el.section(
            sp_tag("new in 0.7", tone=4, id="home-composed-new"),
            rx.el.h2("Palettes, overlays and a timeline"),
            rx.el.p(
                "Twenty-one more components in the same hand — tables, pagination, statistics, collapse panels, and "
                "overlays on the platform's own <dialog> and Popover API: modal, drawer, popover, tooltip, select, "
                "menu and toast — for 38 UI components in all. Six palettes named after drawing media re-colour "
                "everything without re-rendering it, and Knight Lab's TimelineJS is drawn in silverpoint. In React, "
                "Vue and Angular, and in Python with reflex-silverpoint-react.",
                class_name="spw-lede",
            ),
            rx.el.div(
                *[
                    ux.panel(ro.demo(slug, {"palette": palette}))
                    for slug, palette in (
                        ("statistic", "sanguine"),
                        ("timeline-list", "iron_gall"),
                        ("collapse", "verdigris"),
                    )
                ],
                class_name="spw-grid",
            ),
            rx.el.div(
                sp_button("Palettes", href="/docs/palettes", size="sm", id="home-palettes"),
                sp_button("Composed components", href="/docs/composed", size="sm", id="home-composed"),
                sp_button("Timeline", href="/docs/timeline", size="sm", id="home-timeline"),
                class_name="spw-row",
            ),
            class_name="spw-home-section",
        ),
        rx.el.section(
            sp_tag("new in 0.6", tone=4, id="home-catalog-new"),
            rx.el.h2(f"The second catalog: {len(NEW_IN_0_6)} new charts"),
            rx.el.p(
                "Histograms, box plots, violins, ridgelines and beeswarms whose statistics the core derives; "
                "dumbbells, slopes, bumps and diverging bars; squarified treemaps and sunbursts that drill down under "
                "your control; parallel coordinates, contours, Voronoi cells, vector fields and a seeded force-laid "
                "network. The same exact geometry, the same hand.",
                class_name="spw-lede",
            ),
            rx.el.div(
                teaser("box-plot-chart"),
                teaser("ridgeline-chart", substrate="green"),
                teaser("sunburst-chart"),
                teaser("contour-chart", ground="cyanotype"),
                teaser("parallel-coordinates-chart", substrate="ochre"),
                teaser("network-chart"),
                class_name="spw-grid",
            ),
            rx.el.div(
                *[
                    sp_button(
                        f"{family} · {sum(1 for c in NEW_IN_0_6 if c.family == family)}",
                        href=f"/gallery#{family.lower().replace(' & ', '-')}",
                        size="sm",
                        id=f"home-family-{family.lower().replace(' & ', '-')}",
                    )
                    for family in NEW_FAMILIES
                ],
                sp_button("Drill-down", href="/docs/drill-down", size="sm", id="home-drill-down"),
                class_name="spw-row",
            ),
            class_name="spw-home-section",
        ),
        rx.el.section(
            rx.el.div(
                rx.el.div(
                    sp_tag("since 0.3", tone=4, id="home-ui-new"),
                    rx.el.h2(f"{len(UI_COMPONENTS)} form and display components, drawn by the same hand"),
                    rx.el.p(
                        "Buttons, inputs, checkboxes, switches, sliders, tabs, steps, cards, tags, badges, progress, "
                        "alerts and skeletons, with frames hand-drawn by each ground's own inker. A native control "
                        "underneath every one: forms submit, the keyboard follows the WAI-ARIA patterns, and precision "
                        "mode switches the inking off. Every control on this site is one of them.",
                    ),
                    rx.el.div(
                        sp_button("UI components", href="/docs/ui", variant="primary", id="home-ui-docs"),
                        sp_button("Component reference", href="/components", id="home-ui-ref"),
                        class_name="spw-row",
                    ),
                ),
                rx.el.div(
                    *[
                        ui_showcase(ground, substrate)
                        for ground, substrate in (("silverpoint", "cream"), ("cyanotype", "prussian"))
                    ],
                    class_name="spw-grid spw-grid-2",
                ),
                class_name="spw-split spw-split-ui",
            ),
            class_name="spw-home-section",
        ),
        rx.el.section(
            rx.el.h2("Why silverpoint"),
            rx.el.div(
                *[
                    rx.el.div(
                        rx.icon(icon, size=22), rx.el.h3(title), rx.el.p(text), class_name="spw-feature"
                    )
                    for icon, title, text in FEATURES
                ],
                class_name="spw-grid spw-grid-3",
            ),
            class_name="spw-home-section",
        ),
        rx.el.section(
            rx.el.div(
                rx.el.div(
                    rx.el.h2("Two grounds"),
                    rx.el.p(
                        "Tone is hatch density on the silverpoint ground, and line weight on cyanotype. No chart code "
                        'changes between them: ground="cyanotype" on a chart, the provider or a dashboard.',
                    ),
                    rx.el.a("Grounds & substrates →", href="/docs/grounds"),
                ),
                rx.el.div(
                    area_chart(data=ds.AREA_CHART, title="silverpoint · cream", height=120),
                    area_chart(
                        data=ds.AREA_CHART, title="cyanotype · prussian", ground="cyanotype", height=120
                    ),
                    class_name="spw-grid spw-grid-2",
                ),
                class_name="spw-split",
            ),
            class_name="spw-home-section",
        ),
        rx.el.section(
            rx.el.div(
                rx.el.div(
                    rx.el.h2("Also in Python, with Reflex"),
                    rx.el.p(
                        f"reflex-silverpoint-react wraps @silverpoint/react as a Reflex custom component: the {len(CHARTS)} "
                        f"charts, the Dashboard, the {len(UI_COMPONENTS)} UI components, the provider, events, custom "
                        "readouts and SVG export, as Python, and the palettes, "
                        f"{len(cc.REFERENCE)} composed components and overlays and the Knight Lab timeline of silverpoint "
                        f"0.7, and the slide decks of 0.9. Version {sd.REFLEX_LATEST.version} wraps @silverpoint/react {sd.REFLEX_LATEST.wraps}. This "
                        "site is built with it.",
                    ),
                    rx.el.div(
                        sp_button("Reflex guide", href="/docs/reflex", id="home-reflex-guide"),
                        ext_link(
                            "reflex-silverpoint-react on GitHub",
                            sd.REFLEX_REPO,
                            class_name="spw-button spw-button-ghost",
                        ),
                        ext_link("PyPI", sd.REFLEX_PYPI, class_name="spw-button spw-button-ghost"),
                        class_name="spw-row",
                    ),
                ),
                code_block(
                    """import reflex as rx
from reflex_silverpoint_react import donut_chart, radar_chart

rx.hstack(
    donut_chart(data=budget, name_key="name", value_key="value", title="Budget"),
    radar_chart(data=profile, subject_key="subject", value_key="value", title="Profile"),
)""",
                    "python",
                ),
                class_name="spw-split",
            ),
            rx.el.div(
                donut_chart(data=ds.DONUT_CHART, title="Budget", height=150),
                radar_chart(data=ds.RADAR_CHART, title="Profile", height=150),
                wind_rose(
                    data=ds.WIND_ROSE,
                    bearing_key="bearing",
                    value_key="speed",
                    title="Wind",
                    height=150,
                    substrate="blue",
                ),
                class_name="spw-grid spw-grid-3",
            ),
            class_name="spw-home-section",
        ),
        rx.el.section(
            rx.el.div(
                rx.el.h2("Made by Ernesto Crespo"),
                rx.el.p(
                    "silverpoint is designed and developed by ",
                    ext_link(sd.AUTHOR, sd.AUTHOR_URL),
                    ", released under the ",
                    ext_link("MIT license", sd.REPO_LICENSE),
                    ". Found a bug or a chart that draws wrong? ",
                    rx.el.a("Report it", href="/support"),
                    ".",
                ),
                rx.el.div(
                    ext_link("seraph.to", sd.AUTHOR_URL, class_name="spw-button"),
                    ext_link(
                        "github.com/ecrespo", sd.AUTHOR_GITHUB, class_name="spw-button spw-button-ghost"
                    ),
                    class_name="spw-row",
                ),
                class_name="spw-author",
            ),
            class_name="spw-home-section",
        ),
        wide=True,
    )


def register(app: rx.App) -> None:
    app.add_page(
        index,
        route="/",
        title="silverpoint · Renaissance-drawn charts for React, Vue and Angular",
        description=(
            f"silverpoint: {len(CHARTS)} charts and {len(UI_COMPONENTS)} UI components for React, Vue, Angular and Reflex "
            "drawn in the manner of a Renaissance silverpoint drawing. Exact geometry, hand-drawn ornament, accessible "
            "and server-rendered."
        ),
    )
