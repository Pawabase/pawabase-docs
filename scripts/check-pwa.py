"""Check every ```pwa example in the docs with the Pawabase server's own reader.

    PAWABASE_SERVER=../pawabase ../pawabase/.venv/bin/python scripts/check-pwa.py [pages…]

Each example is read on its own, exactly as the server reads files for `POST /code/check`: the syntax, every
declaration against the Platform API's models, table fields, schedules, mail templates, the flows that
subscriptions and hooks start, and every flow step against the real block catalogue. Warnings count as
problems: an example should be something you can copy as it is. An example whose first line is
`# error: <text>` must instead be refused, with a message containing <text>, so the docs never show an
error the server does not give.

The server repository is private, so this runs where it is checked out (it is not part of `mint validate`).
"""

from __future__ import annotations

import os
import re
import sys
from pathlib import Path

DOCS = Path(__file__).resolve().parent.parent
SERVER = Path(os.environ.get("PAWABASE_SERVER", DOCS.parent / "pawabase")).resolve()
sys.path.insert(0, str(SERVER))
os.environ.setdefault("SILLO_ENV_FILE", "")

from pawabase_server.pwa import project, syntax  # noqa: E402

FENCE = re.compile(r"^( *)```pwa\b[^\n]*\n(.*?)^\1```", re.M | re.S)
EXPECT = re.compile(r"^#\s*error:\s*(.+)$")


def problems(text: str) -> list[str]:
    report = project.check({"example.pwa": text}, {})
    return [
        f"line {e.get('line', '?')}: {e.get('severity', 'error')}: {e['message']}"
        for e in report["errors"] + report.get("warnings", [])
    ]


def main(argv: list[str]) -> int:
    pages = [Path(p).resolve() for p in argv] or sorted(DOCS.rglob("*.mdx"))
    pages = [p for p in pages if "node_modules" not in p.parts]
    checked = failed = 0
    for page in pages:
        source = page.read_text()
        for match in FENCE.finditer(source):
            indent, body = match.group(1), match.group(2)
            text = "\n".join(line[len(indent) :] for line in body.split("\n"))
            line = source.count("\n", 0, match.start()) + 1
            where = f"{page.relative_to(DOCS)}:{line}"
            checked += 1
            first = text.lstrip().split("\n", 1)[0]
            expected = EXPECT.match(first)
            try:
                found = problems(text)
            except syntax.PwaError as exc:
                found = [f"line {exc.line}: {exc.message}"]
            if expected:
                want = expected.group(1).strip()
                if not any(want in f for f in found):
                    failed += 1
                    print(f"{where}: expected an error containing `{want}`, got {found or 'none'}")
            elif found:
                failed += 1
                for f in found:
                    print(f"{where}: {f}")
    print(f"{checked} .pwa examples checked, {failed} with problems")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
