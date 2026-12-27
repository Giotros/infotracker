# Examples

The shortest path from a supplier feed to rows you can query.

## 1. Start the backend and create your user

Follow "Running it locally" in the README, then:

```bash
curl -X POST http://localhost:8000/users/ \
  -H 'Content-Type: application/json' \
  -d '{"email": "you@example.com", "password": "your-password"}'
```

Use a password you do not use anywhere else. It only guards your local
instance, but habits travel.

## 2. Register a supplier and map its tags

Say a supplier publishes products like this:

```xml
<product>
  <sku>ABC-123</sku>
  <wholesale>14.90</wholesale>
  <qty>37</qty>
  <group>Kitchen</group>
</product>
```

In the frontend, add the supplier with its feed URL and map the tags:
`sku` to code, `wholesale` to price, `qty` to stock, `group` to category.
That mapping is stored per supplier, so the next supplier can use completely
different tag names and nothing else changes.

## 3. Collect

```bash
python run_collector.py
```

The collector walks every supplier, downloads its feed, applies the mapping,
and upserts one row per product for today. Run it twice in a day and the
second run updates the same rows instead of duplicating them.

## 4. Check a mapping before you save it

`tools/feed_mapping.py` is a small standalone helper for sanity checking a
mapping against a sample record, with no database involved:

```python
from tools.feed_mapping import apply_mapping, validate_mapping

mapping = {"code": "sku", "price": "wholesale", "stock": "qty", "category": "group"}
print(validate_mapping(mapping))
print(apply_mapping({"sku": "ABC-123", "wholesale": "14.90"}, mapping))
```

Missing fields come back as `None` instead of raising, so you can see
exactly which tag name is wrong.
