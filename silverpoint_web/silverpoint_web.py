"""silverpoint web: documentation, gallery and examples of silverpoint, as a static Reflex site.

The site is frontend-only: ``enable_state=False`` compiles it without a Reflex backend, so it is
exported with ``reflex export --frontend-only`` and served as static files by Vercel. Every control
(framework tabs, the gallery's ground selectors) is a silverpoint UI component driven by client-side
state.
"""

import reflex as rx
import reflex_vercel_analytics as rva

from .pages import (
    ai_docs,
    charts,
    components,
    deck_docs,
    docs,
    embed_docs,
    gallery,
    home,
    host_docs,
    presentation,
    project,
    python_docs,
    reflex_docs,
    tutorials,
    ui_docs,
)

app = rx.App(
    enable_state=False,
    stylesheets=["/silverpoint_web.css"],
    head_components=[
        rx.el.link(rel="preconnect", href="https://fonts.googleapis.com"),
        rx.el.link(rel="preconnect", href="https://fonts.gstatic.com", cross_origin=""),
        rx.el.link(
            rel="stylesheet",
            href="https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&display=swap",
        ),
        rx.el.meta(name="author", content="Ernesto Crespo"),
        rx.el.meta(name="theme-color", content="#ede7da"),
        rx.el.link(rel="icon", href="/favicon.svg", type="image/svg+xml"),
    ],
    html_lang="en",
)
# Vercel Web Analytics: page views on every route, configured by vercel_analytics.toml.
rva.install(app)

home.register(app)
gallery.register(app)
charts.register(app)
components.register(app)
docs.register(app)
reflex_docs.register(app)
ui_docs.register(app)
ai_docs.register(app)
deck_docs.register(app)
embed_docs.register(app)
host_docs.register(app)
python_docs.register(app)
tutorials.register(app)
presentation.register(app)
project.register(app)
