from pydantic import BaseModel, HttpUrl
from typing import List, Optional
from datetime import datetime

class SupplierBase(BaseModel):
    name: str
    xml_url: HttpUrl

class SupplierCreate(SupplierBase):
    pass

class Supplier(SupplierBase):
    id: int
    class Config: orm_mode = True

class FieldMap(BaseModel):
    code_field: str
    price_field: str
    stock_field: str
    category_field: Optional[str] = None
    name_field: Optional[str] = None
    class Config: orm_mode = True

class UserBase(BaseModel):
    email: str

class UserCreate(UserBase):
    password: str

class User(UserBase):
    id: int
    is_active: bool
    suppliers: List[Supplier] = []
    class Config: orm_mode = True

class ProductData(BaseModel):
    datetime: datetime
    code: str
    price: float
    stock: int
    category: str
    supplier: Supplier
    class Config: orm_mode = True