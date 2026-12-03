"""Hermes Agent plugin: registers the HYSYS Companion usage guide skill."""
from pathlib import Path

SKILL = Path(__file__).resolve().parent / "skills" / "hysys-companion" / "SKILL.md"


def register(ctx):
    if SKILL.is_file():
        ctx.register_skill("hysys-companion", SKILL)
