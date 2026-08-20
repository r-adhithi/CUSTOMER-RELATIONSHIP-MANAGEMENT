from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List
from app.database.session import get_db
from app.models.domain import Customer, Lead, LeadStatus, UserRole
from app.schemas.dto import CustomerCreate, CustomerUpdate, CustomerResponse, LeadCreate, LeadUpdate, LeadResponse

customer_router = APIRouter(prefix="/customers", tags=["Customer Management"])
lead_router = APIRouter(prefix="/leads", tags=["Lead Management"])

# --- Customer Endpoints ---
@customer_router.get("/", response_model=List[CustomerResponse])
async def list_customers(skip: int = 0, limit: int = 100, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Customer).offset(skip).limit(limit))
    return result.scalars().all()

@customer_router.post("/", response_model=CustomerResponse, status_code=status.HTTP_201_CREATED)
async def create_customer(customer_in: CustomerCreate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Customer).filter(Customer.email == customer_in.email))
    if result.scalars().first():
        raise HTTPException(status_code=400, detail="Customer with this email already exists.")
    
    new_customer = Customer(**customer_in.model_dump())
    db.add(new_customer)
    await db.commit()
    await db.refresh(new_customer)
    return new_customer

@customer_router.get("/{customer_id}", response_model=CustomerResponse)
async def get_customer(customer_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Customer).filter(Customer.id == customer_id))
    customer = result.scalars().first()
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    return customer

@customer_router.put("/{customer_id}", response_model=CustomerResponse)
async def update_customer(customer_id: int, customer_in: CustomerUpdate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Customer).filter(Customer.id == customer_id))
    customer = result.scalars().first()
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    
    update_data = customer_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(customer, field, value)
    
    await db.commit()
    await db.refresh(customer)
    return customer

@customer_router.delete("/{customer_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_customer(customer_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Customer).filter(Customer.id == customer_id))
    customer = result.scalars().first()
    if not customer:
        raise HTTPException(status_code=404, detail="Customer not found")
    
    await db.delete(customer)
    await db.commit()
    return None

# --- Lead Endpoints ---
@lead_router.get("/", response_model=List[LeadResponse])
async def list_leads(skip: int = 0, limit: int = 100, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Lead).offset(skip).limit(limit))
    return result.scalars().all()

@lead_router.post("/", response_model=LeadResponse, status_code=status.HTTP_201_CREATED)
async def create_lead(lead_in: LeadCreate, db: AsyncSession = Depends(get_db)):
    new_lead = Lead(**lead_in.model_dump())
    db.add(new_lead)
    await db.commit()
    await db.refresh(new_lead)
    return new_lead

@lead_router.put("/{lead_id}", response_model=LeadResponse)
async def update_lead(lead_id: int, lead_in: LeadUpdate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Lead).filter(Lead.id == lead_id))
    lead = result.scalars().first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    update_data = lead_in.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(lead, field, value)
    
    await db.commit()
    await db.refresh(lead)
    return lead

@lead_router.delete("/{lead_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_lead(lead_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Lead).filter(Lead.id == lead_id))
    lead = result.scalars().first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    await db.delete(lead)
    await db.commit()
    return None

@lead_router.post("/{lead_id}/convert", response_model=CustomerResponse)
async def convert_lead_to_customer(lead_id: int, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Lead).filter(Lead.id == lead_id))
    lead = result.scalars().first()
    if not lead:
        raise HTTPException(status_code=404, detail="Lead not found")
    
    if lead.status == LeadStatus.WON and lead.converted_customer_id:
        c_res = await db.execute(select(Customer).filter(Customer.id == lead.converted_customer_id))
        return c_res.scalars().first()
    
    new_customer = Customer(
        full_name=lead.contact_name,
        company_name=lead.company_name,
        email=lead.email,
        phone_number=lead.phone,
        status="ACTIVE",
        assigned_to_id=lead.assigned_to_id
    )
    db.add(new_customer)
    await db.flush()
    
    lead.status = LeadStatus.WON
    lead.converted_customer_id = new_customer.id
    await db.commit()
    await db.refresh(new_customer)
    return new_customer
