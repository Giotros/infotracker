from sqlalchemy.orm import Session
from . import models, schemas

def get_user_by_email(db: Session, email: str):
    return db.query(models.User).filter(models.User.email == email).first()

def create_user(db: Session, user: schemas.UserCreate):
    from .auth import pwd_context
    hashed_password = pwd_context.hash(user.password)
    db_user = models.User(email=user.email, hashed_password=hashed_password)
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user

def get_suppliers(db: Session, user_id: int):
    return db.query(models.Supplier).filter(models.Supplier.user_id == user_id).all()

def create_user_supplier(db: Session, supplier: schemas.SupplierCreate, user_id: int):
    db_supplier = models.Supplier(name=supplier.name, xml_url=str(supplier.xml_url), user_id=user_id)
    db.add(db_supplier)
    db.commit()
    db.refresh(db_supplier)
    return db_supplier

def get_or_create_field_map(db: Session, supplier_id: int, user_id: int):
    supplier = db.query(models.Supplier).filter(models.Supplier.id == supplier_id, models.Supplier.user_id == user_id).first()
    if not supplier: return None
    
    field_map = db.query(models.SupplierFieldMap).filter(models.SupplierFieldMap.supplier_id == supplier_id).first()
    if not field_map:
        field_map = models.SupplierFieldMap(supplier=supplier)
        db.add(field_map)
        db.commit()
        db.refresh(field_map)
    return field_map

def update_field_map(db: Session, field_map_id: int, updates: schemas.FieldMap):
    db.query(models.SupplierFieldMap).filter(models.SupplierFieldMap.supplier_id == field_map_id).update(updates.dict())
    db.commit()
    return db.query(models.SupplierFieldMap).filter(models.SupplierFieldMap.supplier_id == field_map_id).first()

def get_product_data(db: Session, user_id: int, skip: int = 0, limit: int = 100):
    return db.query(models.ProductData).filter(models.ProductData.user_id == user_id).offset(skip).limit(limit).all()