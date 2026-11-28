"""/presentation: the tour of silverpoint, a Marp deck drawn by sp_deck, and its link on the home page.

Every fence names a catalog chart with props it declares (as REQ-591 asks of the site's other decks),
the deck keeps ``hash`` off (REQ-602), and its facts are the catalog's.
"""

import json
import re
from pathlib import Path

from silverpoint_web import agent
from silverpoint_web.pages import home, presentation

CATALOG = agent.load_catalog()
CHARTS = {chart["slug"]: chart for chart in CATALOG["charts"]}
FENCE = re.compile(r"^```silverpoint\n(.*?)\n```$", re.MULTILINE | re.DOTALL)
TOUR = presentation.TOUR


def test_tour_is_served_from_assets():
    assert presentation.TOUR_FILE.parent.name == "decks"
    assert "/decks/" + presentation.TOUR_FILE.name == presentation.TOUR_URL


def test_req_591_every_fence_names_a_catalog_chart_and_declared_props():
    common = {prop["name"] for prop in CATALOG["common"]["chart"]}
    specs = [json.loads(body) for body in FENCE.findall(TOUR)]
    assert len(specs) >= 8
    for spec in specs:
        chart = CHARTS[spec["chart"]]
        declared = common | {prop["name"] for prop in chart["props"]}
        assert set(spec.get("props", {})) <= declared, spec
        assert 90 <= spec.get("height", 360) <= 720
        assert 160 <= spec.get("width", 640) <= 1280


def test_no_note_reads_as_a_directive():
    # A comment starting with a directive name is a directive, not a presenter note (SP027).
    for comment in re.findall(r"<!--\s*(.*?)\s*-->", TOUR, re.DOTALL):
        key, _, value = comment.partition(":")
        if key.strip().lstrip("_") in {"ground", "substrate", "mode", "class", "paginate"}:
            assert len(value.split()) == 1 or value.strip() in {"lead invert"}, comment


def test_req_602_tour_never_takes_the_url_hash():
    assert "hash=True" not in Path(presentation.__file__).read_text()


def test_tour_covers_every_topic():
    for topic in (
        "@silverpoint/react",
        "@silverpoint/vue",
        "@silverpoint/angular",
        "reflex-silverpoint-react",
        "SpDeck",
        "MCP",
        "SKILL.md",
        "@silverpoint/embed",
        "<silverpoint-chart>",
    ):
        assert topic in TOUR, topic


def test_tour_facts_are_the_catalogs():
    assert f"{len(CATALOG['charts'])} charts in {len(CATALOG['families'])} families" in TOUR
    assert f"{len(CATALOG['components'])} UI components" in TOUR
    assert f"silverpoint {agent.CATALOG_VERSION}" in TOUR
    for tool in json.loads(agent.TOOLS_FILE.read_text())["tools"]:
        assert f"`{tool['name']}`" in TOUR, tool["name"]
    for host in CATALOG["hosts"]:
        assert host["name"] in TOUR, host["name"]


def test_home_links_to_the_presentation():
    source = Path(home.__file__).read_text()
    assert "pr.ROUTE" in source and "pr.TOUR_URL" in source
    assert presentation.ROUTE == "/presentation"
