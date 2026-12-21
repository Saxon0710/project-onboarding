"""Small read-only catalog for reproducing the onboarding example."""

import argparse
import json

BOOKS = {"B01": "Dune", "B02": "Emma"}


def search(term):
    return {key: title for key, title in BOOKS.items() if term.casefold() in title.casefold()}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("action", choices=["find", "export"])
    parser.add_argument("term")
    parser.add_argument("--enable-export", action="store_true")
    args = parser.parse_args()
    if args.action == "export" and not args.enable_export:
        parser.error("export disabled")
    matches = search(args.term)
    if args.action == "export":
        print(json.dumps(matches))
    else:
        print("\n".join(f"{key} {title}" for key, title in matches.items()) or "No matches")


if __name__ == "__main__":
    main()
