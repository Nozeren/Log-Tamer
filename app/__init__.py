import json
from pathlib import Path


from flask import Flask


def create_app():
    app = Flask(__name__)

    config_path = Path(__file__).parent.parent / "config" / "config.json"

    if config_path.exists():

        with open(config_path, "r", encoding="utf-8") as file:
            json_config = json.load(file)
            app.config.update(json_config)


    from .views.home import home
    from .views.logs import logs

    app.register_blueprint(home)
    app.register_blueprint(logs)

    return app

