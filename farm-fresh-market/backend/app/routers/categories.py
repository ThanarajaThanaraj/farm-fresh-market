from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func
from typing import List

from .. import models, schemas
from ..database import get_db

router = APIRouter(prefix="/api/categories", tags=["Categories"])


@router.get("", response_model=List[schemas.CategoryOut])
def get_categories(db: Session = Depends(get_db)):
    """Return all active categories along with a live product count for each."""
    try:
        rows = (
            db.query(
                models.Category,
                func.count(models.Product.id).label("product_count"),
            )
            .outerjoin(
                models.Product,
                (models.Product.category_id == models.Category.id)
                & (models.Product.status == True),  # noqa: E712
            )
            .filter(models.Category.status == True)  # noqa: E712
            .group_by(models.Category.id)
            .order_by(models.Category.category_name.asc())
            .all()
        )

        return [
            schemas.CategoryOut(
                id=category.id,
                category_name=category.category_name,
                category_image=category.category_image,
                product_count=count,
            )
            for category, count in rows
        ]
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Failed to fetch categories: {exc}")


@router.get("/{category_id}", response_model=schemas.CategoryOut)
def get_category(category_id: int, db: Session = Depends(get_db)):
    """Return a single category with its live product count."""
    category = (
        db.query(models.Category)
        .filter(models.Category.id == category_id, models.Category.status == True)  # noqa: E712
        .first()
    )
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")

    count = (
        db.query(func.count(models.Product.id))
        .filter(models.Product.category_id == category_id, models.Product.status == True)  # noqa: E712
        .scalar()
    )
    return schemas.CategoryOut(
        id=category.id,
        category_name=category.category_name,
        category_image=category.category_image,
        product_count=count or 0,
    )


@router.get("/{category_id}/products", response_model=schemas.PaginatedProducts)
def get_products_by_category(
    category_id: int,
    page: int = 1,
    page_size: int = 20,
    db: Session = Depends(get_db),
):
    """Return all active products belonging to a category, paginated."""
    category = (
        db.query(models.Category)
        .filter(models.Category.id == category_id, models.Category.status == True)  # noqa: E712
        .first()
    )
    if not category:
        raise HTTPException(status_code=404, detail="Category not found")

    if page < 1:
        page = 1
    if page_size < 1 or page_size > 100:
        page_size = 20

    query = db.query(models.Product).filter(
        models.Product.category_id == category_id,
        models.Product.status == True,  # noqa: E712
    )
    total = query.count()
    products = (
        query.order_by(models.Product.product_name.asc())
        .offset((page - 1) * page_size)
        .limit(page_size)
        .all()
    )

    items = [
        schemas.ProductOut(
            id=p.id,
            category_id=p.category_id,
            category_name=category.category_name,
            product_name=p.product_name,
            description=p.description,
            product_image=p.product_image,
            price=p.price,
            stock=p.stock,
            unit=p.unit,
            is_featured=p.is_featured,
            is_popular=p.is_popular,
        )
        for p in products
    ]

    return schemas.PaginatedProducts(total=total, page=page, page_size=page_size, items=items)
