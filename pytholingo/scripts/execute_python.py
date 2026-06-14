#!/usr/bin/env python3
"""Безопасное выполнение учебного Python-кода. Читает JSON из stdin, пишет JSON в stdout."""
import builtins
import io
import json
import sys

ALLOWED_BUILTINS = {
    "print": print,
    "range": range,
    "len": len,
    "sum": sum,
    "max": max,
    "min": min,
    "int": int,
    "float": float,
    "str": str,
    "bool": bool,
    "list": list,
    "dict": dict,
    "tuple": tuple,
    "abs": abs,
    "round": round,
    "enumerate": enumerate,
    "zip": zip,
    "sorted": sorted,
    "type": type,
    "map": map,
    "filter": filter,
    "ord": ord,
    "chr": chr,
    "setattr": setattr,
    "getattr": getattr,
    "__build_class__": builtins.__build_class__,
}


def serialize(value):
    if isinstance(value, (str, int, float, bool)) or value is None:
        return value
    if isinstance(value, list):
        return [serialize(v) for v in value]
    return str(value)


def main():
    try:
        payload = json.load(sys.stdin)
        code = payload.get("code", "")
    except json.JSONDecodeError:
        print(json.dumps({"output": "Invalid request", "error": True}))
        return

    namespace = {"__builtins__": ALLOWED_BUILTINS, "__name__": "__main__"}
    stdout = io.StringIO()
    sys.stdout = stdout
    error = False

    try:
        exec(code, namespace, namespace)
    except Exception as exc:
        sys.stdout = sys.__stdout__
        print(json.dumps({"output": str(exc), "error": True, "variables": {}}))
        return
    finally:
        sys.stdout = sys.__stdout__

    variables = {
        k: serialize(v)
        for k, v in namespace.items()
        if not k.startswith("__")
    }
    output = stdout.getvalue()

    print(
        json.dumps(
            {
                "output": output,
                "variables": variables,
                "error": error,
            }
        )
    )


if __name__ == "__main__":
    main()
