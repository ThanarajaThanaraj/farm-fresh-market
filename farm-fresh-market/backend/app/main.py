from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from .routers import categories, products

app = FastAPI(
    title="Farm Fresh Market API",
    description="Backend API for the Farm Fresh Market customer storefront.",
    version="1.0.0",
)

# ---------------------------------------------------------------
# CORS — allow the Vite dev server / frontend origin(s)
# ---------------------------------------------------------------
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ---------------------------------------------------------------
# Global error handler — return a clean JSON error instead of a trace
# ---------------------------------------------------------------
@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception):
    return JSONResponse(
        status_code=500,
        content={"detail": "Something went wrong on our end. Please try again."},
    )


@app.get("/", tags=["Health"])
def health_check():
    return {"status": "ok", "message": "Farm Fresh Market API is running"}


app.include_router(categories.router)
app.include_router(products.router)
