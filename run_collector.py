# run_collector.py

import requests
import xml.etree.ElementTree as ET
from datetime import datetime

# Import the components from our FastAPI app
from api.database import SessionLocal
from api import models, crud

def fetch_xml_content(url):
    try:
        headers = {'User-Agent': 'Mozilla/5.0'}
        r = requests.get(url, headers=headers, timeout=60)
        r.raise_for_status()
        return ET.fromstring(r.content)
    except Exception as e:
        print(f"  -> ERROR fetching/parsing XML from {url}: {e}")
    return None

def process_data_with_mapping(root, field_map):
    products_data = []
    for product_node in root.findall('.//product'):
        try:
            data = {
                'code': product_node.findtext(field_map.code_field, default='').strip(),
                'price': float(product_node.findtext(field_map.price_field, default='0').replace(",", ".")),
                'stock': int(product_node.findtext(field_map.stock_field, default='0')),
                'category': product_node.findtext(field_map.category_field, default='Uncategorized').strip(),
            }
            if data['code']:
                products_data.append(data)
        except (ValueError, TypeError):
            continue
    return products_data

def run():
    print("Starting data collection process...")
    db = SessionLocal()

    all_suppliers = db.query(models.Supplier).all()

    if not all_suppliers:
        print("No suppliers configured in the database. Exiting.")
        return

    for supplier in all_suppliers:
        print(f"\nProcessing supplier: '{supplier.name}' for user: '{supplier.owner.email}'")

        if not supplier.field_map:
            print(f"  -> WARNING: No field map found for {supplier.name}. Skipping.")
            continue

        xml_root = fetch_xml_content(supplier.xml_url)
        if xml_root is None:
            continue

        products = process_data_with_mapping(xml_root, supplier.field_map)

        if not products:
            print(f"  -> No products found for {supplier.name}.")
            continue

        now = datetime.now()
        count = 0
        for product_data in products:
            # Check if a record for this code and date already exists
            existing_record = db.query(models.ProductData).filter(
                models.ProductData.code == product_data['code'],
                models.ProductData.supplier_id == supplier.id,
                models.ProductData.datetime >= now.date()
            ).first()

            if existing_record:
                # Update existing record
                existing_record.price = product_data['price']
                existing_record.stock = product_data['stock']
                existing_record.datetime = now
            else:
                # Create new record
                new_db_entry = models.ProductData(
                    datetime=now,
                    code=product_data['code'],
                    price=product_data['price'],
                    stock=product_data['stock'],
                    category=product_data['category'],
                    supplier_id=supplier.id,
                    user_id=supplier.user_id
                )
                db.add(new_db_entry)
                count += 1

        db.commit()
        print(f"  -> SUCCESS: Saved/updated {len(products)} products. ({count} new entries).")

    db.close()
    print("\nAll tasks completed!")

if __name__ == "__main__":
    run()