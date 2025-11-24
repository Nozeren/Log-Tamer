from flask import current_app

from pathlib import Path


def get_log_files() -> list[str]:
    """
    Return a list of .log filenames from the project path defined in Flask config.
    """
    project_path = Path(current_app.config.get("project_path", "."))

    if not project_path.exists():
        raise FileNotFoundError(f"Project path does not exist: {project_path}")

    files = list(project_path.glob("*.log"))
    return [file.name for file in files]
