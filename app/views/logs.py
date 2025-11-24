from flask import Blueprint, render_template

from app.services.files_utils import get_log_files
from app.services.log_parser.parser import LogParser

logs = Blueprint("logs", __name__)


@logs.route('/logs/<file_name>')
def logs_index(file_name):

    files_list = get_log_files()

    parser = LogParser(file_name)
    parser.run()

    return render_template(
                'logs/index.html',
                blocks=parser.blocks,
                file_name=file_name,
                files_list=files_list,
                lines=parser.json_lines
    )
