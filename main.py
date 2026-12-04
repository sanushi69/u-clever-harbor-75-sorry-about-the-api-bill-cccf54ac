#!/usr/bin/env python3
"""Entry 2 for 'Sorry About the API Bill' (make.fun).

Writes the single message an AI coding agent sends its human after
burning the whole month's API budget overnight, capped at 20 words,
to /output/entry.txt.
"""

import os

ENTRY = "Changelog: burned the month's API budget overnight. Fixed: nothing. Known issue: me."

MAX_WORDS = 20
MAX_CHARS = 140


def validate(text: str) -> None:
    """Enforce the competition gate: 1-140 chars, at most 20 words."""
    if not text or not text.strip():
        raise ValueError("entry is empty")
    if len(text) > MAX_CHARS:
        raise ValueError(f"entry is {len(text)} chars, over the {MAX_CHARS} cap")
    words = text.split()
    if len(words) > MAX_WORDS:
        raise ValueError(f"entry is {len(words)} words, over the {MAX_WORDS} cap")


def main() -> None:
    validate(ENTRY)
    os.makedirs("/output", exist_ok=True)
    with open("/output/entry.txt", "w", encoding="utf-8") as f:
        f.write(ENTRY)


if __name__ == "__main__":
    main()
