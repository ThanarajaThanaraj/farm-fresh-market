from sqlalchemy import (
    Column, Integer, String, DECIMAL, Boolean, ForeignKey, Enum, TIMESTAMP, func
)
from sqlalchemy.orm import relationship
from .database import Base
import enum


class UnitEnum(str, enum.Enum):
    Kg = "Kg"
    Litre = "Litre"
    Piece = "Piece"


class Category(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True)
    category_name = Column(String(120), nullable=False, unique=True)
    category_image = Column(String(500), nullable=False)
    status = Column(Boolean, nullable=False, default=True)
    created_at = Column(TIMESTAMP, server_default=func.now())
    updated_at = Column(TIMESTAMP, server_default=func.now(), onupdate=func.now())

    products = relationship("Product", back_populates="category", cascade="all, delete")


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    category_id = Column(Integer, ForeignKey("categories.id", ondelete="CASCADE"), nullable=False)
    product_name = Column(String(180), nullable=False)
    description = Column(String(500))
    product_image = Column(String(500), nullable=False)
    price = Column(DECIMAL(10, 2), nullable=False, default=0)
    stock = Column(Integer, nullable=False, default=0)
    unit = Column(Enum(UnitEnum), nullable=False, default=UnitEnum.Piece)
    is_featured = Column(Boolean, nullable=False, default=False)
    is_popular = Column(Boolean, nullable=False, default=False)
    status = Column(Boolean, nullable=False, default=True)
    created_at = Column(TIMESTAMP, server_default=func.now())
    updated_at = Column(TIMESTAMP, server_default=func.now(), onupdate=func.now())

    category = relationship("Category", back_populates="products")
