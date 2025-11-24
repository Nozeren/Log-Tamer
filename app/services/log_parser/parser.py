from __future__ import annotations

import json
from pathlib import Path
from typing import Dict, List

from flask import current_app

from .blocker_builder import *

class LogParser:
    def __init__(self, file: str) -> None:
        # Load configuration JSON
        with open('config/config.json', 'r', encoding='utf-8') as f:
            self.config = json.load(f)

        # Initialize file path and log lines
        config = current_app.config
        self.project_path: str = config.get('project_path', '.')
        self.file_path: Path = Path(self.project_path) / file

        self.bookmarks: Dict = {}
        self.blocks: Dict[str, List[Dict[str, str | int | None]]] = {}

        self.current_index_line: int = 0
        self.idx: int = 0
        self.json_lines: list = []

        self.line: str | None = None
        text = self.file_path.read_text(encoding='utf-8') if self.file_path.exists() else ''
        self.lines = text.splitlines()

    def process_builder(self, builder: BlockBuilder, type: str) -> None:
        if block := builder.build():
            self.blocks[type].append(block)

    def run(self) -> LogParser:

        for line in self.lines:
            line = json.loads(line)
            self.json_lines.append(line)

        while self.idx < len(self.lines):
            raw_line = self.lines[self.idx]
            self.line = json.loads(raw_line)

            for builder_class, config_dict, type in [
                (BookmarkBuilder, self.config.get('bookmarks', {}), 'bookmarks'),
                (IndexBuilder, self.config.get('indices', {}), 'indices')
            ]:
                if type not in self.blocks:
                    self.blocks[type] = []

                for config in config_dict.values():
                    builder = builder_class(config=config, line=self.line, line_number=self.idx, lines=self.lines)
                    self.process_builder(builder, type)

            self.idx += 1

        return self

