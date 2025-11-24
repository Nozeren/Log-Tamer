from functools import wraps
import re
from typing import Callable, Dict

ExportFn = Callable[[str, dict, str], str]

alias_formatter: Dict[str, ExportFn] = {}

def apply_alias(text: str, alias_conf: dict) -> str:
    for alias_type in alias_conf:
        text = alias_formatter[alias_type](text, alias_conf, alias_type)
    return text

def register_alias(format_type: str) -> Callable[[ExportFn], ExportFn]:
    def decorator(fn: ExportFn) -> ExportFn:
        @wraps(fn)
        def wrapper(current_line: str, format_dict: dict, filter: str) -> str:
            return fn(current_line, format_dict, filter)

        alias_formatter[format_type] = wrapper
        return wrapper
    return decorator


@register_alias('regex')
def alias_regex(current_line: str, format_dict: dict, filter: str) -> str:
    regex_pattern = format_dict[filter]
    match = re.search(regex_pattern, current_line, re.DOTALL)
    if match:
        current_line = match.group(1).strip()
    return current_line


@register_alias('replace')
def alias_replace(current_line: str, format_dict: dict, filter: str) -> str:
    replace_cfg = format_dict[filter].get('replace')
    return current_line.replace(replace_cfg['value'], replace_cfg['new_value'])


@register_alias('start_of_line')
def alias_start_of_line(current_line: str, format_dict: dict, filter: str) -> str:
    prefix = format_dict[filter]
    return prefix + current_line


@register_alias('rewrite')
def alias_rewrite(current_line: str, format_dict: dict, filter: str) -> str:
    return format_dict[filter]
