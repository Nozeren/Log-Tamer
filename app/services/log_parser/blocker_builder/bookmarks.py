import json
from typing import Any, Dict

from ..utils import apply_alias, matches_any

class BookmarkBuilder:

    def __init__(self, config: Dict, line: Dict[str, Any], line_number: int, lines):
        self.config = config
        self.line = line
        self.line_number = line_number
        self.lines = lines

        self.active: bool = False
        self.first_line: int | None = None
        self.name: str = ""
        self.last_line: int | None = None

    def _matches_boundary(self, key: str) -> bool:
        pattern = self.config.get('boundaries', {}).get(key)
        msg = self.line.get("message")
        return bool(pattern and msg and matches_any(msg, pattern))

    @property
    def is_end(self) -> bool:
        return self._matches_boundary('end')

    @property
    def is_start(self) -> bool:
        return self._matches_boundary('start')


    def close(self) -> None:
        if not self.is_end:
            self.line_number += 1
            return

        if not self.active:
            return

        self.last_line = self.line_number
        self.active = False

    def open(self) -> None:
        if not self.line.get('message'):
            return

        if not self.is_start:
            return

        self.first_line = self.line_number

        alias = self.config.get('alias')
        message = self.line.get('message')

        if alias is not None:
            self.name = apply_alias(message.strip(), alias)

        self.active = True

    def build(self) -> Dict[str, str | int | None] | None:

        self.open()

        self.line_number += 1

        while self.line_number < len(self.lines) and self.active:
            raw_line = self.lines[self.line_number]
            self.line = json.loads(raw_line)

            self.close()

        if not self.active and not self.first_line and not self.last_line:
            return None

        return {"name": self.name,
                "first_line": self.first_line,
                "last_line": self.last_line}

