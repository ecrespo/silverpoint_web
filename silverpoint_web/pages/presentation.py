"""/presentation: a tour of silverpoint as a Marp deck, drawn by ``sp_deck``.

The deck is plain Marp Markdown in ``assets/decks/silverpoint-tour.md`` (also served for download at
``TOUR_URL``), read when the site compiles. It covers the library, its packages, the React, Vue and
Angular adapters, Reflex, the charts and UI components, slide decks, the MCP server and skills, the
embed engine and the hosts. ``hash`` stays off, like every deck on the site.
"""

from pathlib import Path

import reflex as rx
from reflex_silverpoint_react import sp_button, sp_deck

from ..components.layout import shell_page
from ..components.ui import c, choice

TOUR_FILE = Path(__file__).resolve().parents[2] / "assets" / "decks" / "silverpoint-tour.md"
TOUR = TOUR_FILE.read_text()
TOUR_URL = "/decks/silverpoint-tour.md"
ROUTE = "/presentation"

#: The tour's chapters, as the home page lists them.
CHAPTERS = (
    "What silverpoint is",
    "React, Vue and Angular",
    "Reflex",
    "60 charts, 38 UI components",
    "Slide decks",
    "MCP server and skills",
    "Embed engine and hosts",
)

TOUR_NOTES = rx.client_state("hidden", name="tour_notes")
TOUR_PAGE = rx.client_state(1, name="tour_page")
TOUR_TOTAL = rx.client_state(0, name="tour_total")


def tour() -> rx.Component:
    return shell_page(
        rx.el.section(
            rx.el.p("Presentation · Marp", class_name="spw-eyebrow"),
            rx.el.h1("A tour of silverpoint"),
            rx.el.p(
                "The whole library in one Marp deck: what silverpoint is, its packages, the React, Vue and "
                "Angular adapters, the Reflex component, the charts and UI components, slide decks, the MCP "
                "server and skills, and the embed engine with its hosts. The deck is drawn by ",
                c("sp_deck"),
                " from plain Markdown; its charts are live. Click into it, then use the arrows; ",
                c("o"),
                " opens the overview, ",
                c("f"),
                " full screen and ",
                c("n"),
                " the presenter notes.",
                class_name="spw-lede",
            ),
            rx.el.div(choice("Notes", TOUR_NOTES, ("shown", "hidden")), class_name="spw-controls"),
            rx.el.div(
                sp_deck(
                    TOUR,
                    default_page=1,
                    show_notes=TOUR_NOTES.value == "shown",
                    on_page_change=lambda page, total: [TOUR_PAGE.set(page), TOUR_TOTAL.set(total)],
                    on_ready=lambda total: TOUR_TOTAL.set(total),
                    label="A tour of silverpoint",
                    id="tour-deck",
                ),
                class_name="spw-deck-wrap spw-tour-deck",
            ),
            rx.el.p(
                "Slide ",
                c(TOUR_PAGE.value.to_string()),
                " of ",
                c(TOUR_TOTAL.value.to_string()),
                class_name="spw-small",
            ),
            rx.el.div(
                sp_button("Download the Markdown", href=TOUR_URL, size="sm", id="tour-download"),
                sp_button("Write your own deck", href="/docs/decks", size="sm", id="tour-decks"),
                class_name="spw-row",
            ),
            class_name="spw-home-section",
        ),
        wide=True,
    )


def register(app: rx.App) -> None:
    app.add_page(
        tour,
        route=ROUTE,
        title="A tour of silverpoint · presentation",
        description=(
            "A Marp presentation of silverpoint drawn by its own deck component: the library, React, Vue, "
            "Angular and Reflex, the charts and UI components, slide decks, the MCP server and skills, and the "
            "embed engine and its hosts."
        ),
    )
