from pydantic import BaseModel, ConfigDict
from typing import Optional, List
from decimal import Decimal
from enum import Enum


class UnitEnum(str, Enum):
    Kg = "Kg"
    Litre = "Litre"
    Piece = "Piece"


# ---------------------------------------------------------------
# Category schemas
# ---------------------------------------------------------------
class CategoryOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    category_name: str
    category_image: str
    product_count: int = 0


# ---------------------------------------------------------------
# Product schemas
# ---------------------------------------------------------------
class ProductOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    category_id: int
    category_name: Optional[str] = None
    product_name: str
    description: Optional[str] = None
    product_image: str
    price: Decimal
    stock: int
    unit: UnitEnum
    is_featured: bool
    is_popular: bool


class PaginatedProducts(BaseModel):
    total: int
    page: int
    page_size: int
    items: List[ProductOut]
