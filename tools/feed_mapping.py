"""Standalone helpers for supplier XML field mappings.

A mapping says which XML tag holds each field InfoTracker cares about, for
example {"code": "sku", "price": "wholesale"}. These helpers validate a
mapping and apply it to one parsed record. No database, no dependencies.
"""

REQUIRED_FIELDS = ("code", "price", "stock", "category")


def validate_mapping(mapping):
    """Return a list of problems with a mapping. Empty means it is usable."""
    problems = []
    for field in REQUIRED_FIELDS:
        tag = mapping.get(field)
        if not tag or not str(tag).strip():
            problems.append("missing tag for field: " + field)
    tags = [str(tag).strip() for tag in mapping.values() if tag]
    if len(tags) != len(set(tags)):
        problems.append("the same tag is mapped to more than one field")
    return problems


def apply_mapping(record, mapping):
    """Pull the mapped fields out of one record. Missing tags give None."""
    return {field: record.get(tag) for field, tag in mapping.items()}
