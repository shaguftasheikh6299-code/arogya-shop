import os
import hmac
import hashlib
import logging
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Dict, List, Optional

import razorpay
from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, HTTPException
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field
from starlette.middleware.cors import CORSMiddleware

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ.get("DB_NAME", "arogya_shop")]

app = FastAPI(title="Utkarsh Arogya API")
api = APIRouter(prefix="/api")

# Razorpay client (safe fallback if keys not set yet)
RZP_KEY_ID = os.environ.get("RAZORPAY_KEY_ID", "")
RZP_KEY_SECRET = os.environ.get("RAZORPAY_KEY_SECRET", "")
rzp_client = razorpay.Client(auth=(RZP_KEY_ID, RZP_KEY_SECRET)) if (RZP_KEY_ID and RZP_KEY_SECRET) else None


@api.get("/")
async def root():
    return {"status": "ok", "service": "utkarsh-arogya-api"}


# ---------- Products ----------
@api.get("/products")
async def get_products():
    items = await db.products.find({}, {"_id": 0}).to_list(500)
    return items


@api.post("/products")
async def save_product(payload: Dict[str, Any]):
    pid = payload.get("id") or str(uuid.uuid4())[:8]
    payload["id"] = pid
    payload["updatedAt"] = datetime.now(timezone.utc).isoformat()
    await db.products.update_one({"id": pid}, {"$set": payload}, upsert=True)
    return payload


@api.delete("/products/{product_id}")
async def delete_product(product_id: str):
    await db.products.delete_one({"id": product_id})
    return {"deleted": True, "id": product_id}


# ---------- Orders ----------
@api.get("/orders")
async def get_orders():
    items = await db.orders.find({}, {"_id": 0}).sort("createdAt", -1).to_list(500)
    return items


@api.post("/orders")
async def create_order(payload: Dict[str, Any]):
    oid = payload.get("id") or ("UAC" + str(int(datetime.now().timestamp() * 1000))[-6:])
    payload["id"] = oid
    payload["createdAt"] = payload.get("createdAt") or datetime.now(timezone.utc).isoformat()
    payload["status"] = payload.get("status") or "Pending"
    await db.orders.insert_one(payload)
    payload.pop("_id", None)
    return payload


@api.patch("/orders/{order_id}/status")
async def update_order_status(order_id: str, body: Dict[str, str]):
    status = body.get("status", "Pending")
    res = await db.orders.update_one({"id": order_id}, {"$set": {"status": status}})
    if res.matched_count == 0:
        raise HTTPException(status_code=404, detail="Order not found")
    return {"id": order_id, "status": status}


# ---------- Site Settings & Announcements ----------
@api.get("/settings")
async def get_settings():
    doc = await db.settings.find_one({"key": "main"}, {"_id": 0})
    return doc or {"key": "main", "siteSettings": {}, "announcements": []}


@api.put("/settings")
async def update_settings(payload: Dict[str, Any]):
    payload["key"] = "main"
    payload["updatedAt"] = datetime.now(timezone.utc).isoformat()
    await db.settings.update_one({"key": "main"}, {"$set": payload}, upsert=True)
    return payload


# ---------- Razorpay Payment ----------
class RazorpayOrderReq(BaseModel):
    amount: int  # in rupees
    receipt: Optional[str] = None


@api.post("/razorpay/order")
async def create_razorpay_order(req: RazorpayOrderReq):
    if not rzp_client:
        raise HTTPException(status_code=400, detail="Razorpay keys not configured on server")
    order = rzp_client.order.create({
        "amount": req.amount * 100,  # paise
        "currency": "INR",
        "receipt": req.receipt or ("rcpt_" + str(uuid.uuid4())[:8]),
    })
    return {"order": order, "keyId": RZP_KEY_ID}


@api.post("/razorpay/verify")
async def verify_razorpay_payment(body: Dict[str, str]):
    if not RZP_KEY_SECRET:
        raise HTTPException(status_code=400, detail="Razorpay secret not configured")
    order_id = body.get("razorpay_order_id", "")
    payment_id = body.get("razorpay_payment_id", "")
    signature = body.get("razorpay_signature", "")
    generated = hmac.new(
        RZP_KEY_SECRET.encode(),
        f"{order_id}|{payment_id}".encode(),
        hashlib.sha256,
    ).hexdigest()
    if generated != signature:
        raise HTTPException(status_code=400, detail="Invalid payment signature")
    return {"verified": True, "paymentId": payment_id}


app.include_router(api)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
