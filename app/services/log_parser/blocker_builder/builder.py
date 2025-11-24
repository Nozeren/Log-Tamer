from typing import Any, Dict, Protocol


class BlockBuilder(Protocol):
    """
    A block builder is responsible for detecting, tracking, and returning
    structured information about a block of lines in a log or text stream.
    Notes
    -----
    - Implementing classes can handle single-line or multi-line blocks.
    - The dictionary returned by `build` typically includes keys like
      "name", "first_line", "last_line" (or "start_line" / "end_line"),
      but this may vary depending on the block type.
    """

    def __init__(self, config: Dict, line: Dict[str, Any], line_number: int, lines):
        ...

    def _matches_boundary(self, key: str) -> bool:
        ...

    @property
    def is_end(self) -> bool:
        ...

    @property
    def is_start(self) -> bool:
        ...

    def close(self) -> None:
        """
        Checks whether the current line ends a block and finalizes
        state.
        """

    def open(self) -> None:
        """
        Checks whether the current line starts a block and initializes
        state.
        """

    def build(self) -> Dict[str, str | int | None] | None:
        """
        Processes lines to build the block and returns a dictionary with
        block information if the block is complete. Returns None if the
        block is incomplete.
        """
