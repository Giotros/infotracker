from sqlalchemy import Column, Integer, String, Boolean, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from .database import Base

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    is_active = Column(Boolean, default=True)
    suppliers = relationship("Supplier", back_populates="owner", cascade="all, delete-orphan")
    product_data = relationship("ProductData", back_populates="user", cascade="all, delete-orphan")

class Supplier(Base):
    __tablename__ = "suppliers"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    xml_url = Column(String)
    user_id = Column(Integer, ForeignKey("users.id"))
    owner = relationship("User", back_populates="suppliers")
    field_map = relationship("SupplierFieldMap", uselist=False, back_populates="supplier", cascade="all, delete-orphan")
    product_data = relationship("ProductData", back_populates="supplier", cascade="all, delete-orphan")

class SupplierFieldMap(Base):
    __tablename__ = "supplier_field_maps"
    supplier_id = Column(Integer, ForeignKey("suppliers.id"), primary_key=True)
    code_field = Column(String, default='code')
    price_field = Column(String, default='price')
    stock_field = Column(String, default='stock')
    category_field = Column(String, nullable=True)
    name_field = Column(String, nullable=True)
    supplier = relationship("Supplier", back_populates="field_map")

class ProductData(Base):
    __tablename__ = "product_data"
    id = Column(Integer, primary_key=True, index=True)
    datetime = Column(DateTime)
    code = Column(String, index=True)
    price = Column(Float)
    stock = Column(Integer)
    category = Column(String)
    supplier_id = Column(Integer, ForeignKey("suppliers.id"))
    user_id = Column(Integer, ForeignKey("users.id"))
    supplier = relationship("Supplier", back_populates="product_data")
    user = relationship("User", back_populates="product_data")