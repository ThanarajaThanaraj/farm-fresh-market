from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import or_
from typing import List, Optional

from .. import models, schemas
from ..database import get_db

router = APIRouter(prefix="/api/products", tags=["Products"])


def _to_product_out(p: models.Product) -> schemas.ProductOut:
    return schemas.ProductOut(
        id=p.id,
        category_id=p.category_id,
        category_name=p.category.category_name if p.category else None,
        product_name=p.product_name,
        description=p.description,
        product_image=p.product_image,
        price=p.price,
        stock=p.stock,
        unit=p.unit,
        is_featured=p.is_featured,
        is_popular=p.is_popular,
    )


@router.get("/featured", response_model=List[schemas.ProductOut])
def get_featured_products(limit: int = 12, db: Session = Depends(get_db)):
    """Return products flagged as featured, for the home page."""
    try:
        limit = max(1, min(limit, 50))
        products = (
            db.query(models.Product)
            .filter(models.Product.is_featured == True, models.Product.status == True)  # noqa: E712
            .order_by(models.Product.updated_at.desc())
            .limit(limit)
            .all()
        )
        return [_to_product_out(p) for p in products]
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Failed to fetch featured products: {exc}")


@router.get("/popular", response_model=List[schemas.ProductOut])
def get_popular_products(limit: int = 12, db: Session = Depends(get_db)):
    """Return products flagged as popular, for the home page."""
    try:
        limit = max(1, min(limit, 50))
        products = (
            db.query(models.Product)
            .filter(models.Product.is_popular == True, models.Product.status == True)  # noqa: E712
            .order_by(models.Product.updated_at.desc())
            .limit(limit)
            .all()
        )
        return [_to_product_out(p) for p in products]
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Failed to fetch popular products: {exc}")


@router.get("/search", response_model=schemas.PaginatedProducts)
def search_products(
    q: str = Query(..., min_length=1, description="Search term matched against product and category name"),
    page: int = 1,
    page_size: int = 20,
    db: Session = Depends(get_db),
):
    """Search active products by product name or category name."""
    if page < 1:
        page = 1
    if page_size < 1 or page_size > 100:
        page_size = 20

    term = f"%{q.strip()}%"
    query = (
        db.query(models.Product)
        .join(models.Category, models.Product.category_id == models.Category.id)
        .filter(
            models.Product.status == True,  # noqa: E712
            or_(
                models.Product.product_name.ilike(term),
                models.Category.category_name.ilike(term),
            ),
        )
    )
    total = query.count()
    products = (
        query.order_by(models.Product.product_name.asc())
        .offset((page - 1) * page_size)
        .limit(page_size)
        .all()
    )
    return schemas.PaginatedProducts(
        total=total,
        page=page,
        page_size=page_size,
        items=[_to_product_out(p) for p in products],
    )


@router.get("/{product_id}", response_model=schemas.ProductOut)
def get_product(product_id: int, db: Session = Depends(get_db)):
    """Return a single product's details."""
    product = (
        db.query(models.Product)
        .filter(models.Product.id == product_id, models.Product.status == True)  # noqa: E712
        .first()
    )
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    return _to_product_out(product)
