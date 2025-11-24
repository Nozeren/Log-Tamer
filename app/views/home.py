
from flask import Blueprint, render_template

from app.services.files_utils import get_log_files

home = Blueprint("home", __name__)


@home.route('/')
def home_index():
    files_list = get_log_files()

    return render_template('home/index.html', files_list=files_list)
