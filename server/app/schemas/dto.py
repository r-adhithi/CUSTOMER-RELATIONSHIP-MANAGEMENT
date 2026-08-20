from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime
from decimal import Decimal
from app.models.domain import UserRole, LeadStatus, PipelineStage, TicketStatus, PriorityLevel, OrderStatus, InvoiceStatus

# --- Auth Schemas ---
class UserBase(BaseModel):
    email: EmailStr
    full_name: str
    phone_number: Optional[str] = None
    role: UserRole = UserRole.SALES_EXECUTIVE

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    is_active: bool
    is_verified: bool
    avatar_url: Optional[str] = None
    created_at: datetime

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"

class TokenData(BaseModel):
    user_id: Optional[int] = None
    role: Optional[str] = None

class LoginRequest(BaseModel):
    email: EmailStr
    password: str

# --- Customer Schemas ---
class CustomerBase(BaseModel):
    full_name: str
    company_name: Optional[str] = None
    email: EmailStr
    phone_number: Optional[str] = None
    address: Optional[str] = None
    industry: Optional[str] = None
    customer_type: str = "INDIVIDUAL"
    status: str = "ACTIVE"
    communication_pref: str = "EMAIL"

class CustomerCreate(CustomerBase):
    assigned_to_id: Optional[int] = None

class CustomerUpdate(BaseModel):
    full_name: Optional[str] = None
    company_name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone_number: Optional[str] = None
    address: Optional[str] = None
    industry: Optional[str] = None
    customer_type: Optional[str] = None
    status: Optional[str] = None
    assigned_to_id: Optional[int] = None

class CustomerResponse(CustomerBase):
    id: int
    assigned_to_id: Optional[int] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# --- Lead Schemas ---
class LeadBase(BaseModel):
    title: str
    contact_name: str
    company_name: Optional[str] = None
    email: EmailStr
    phone: Optional[str] = None
    lead_source: str = "WEBSITE"
    lead_score: int = 0
    status: LeadStatus = LeadStatus.NEW
    notes: Optional[str] = None

class LeadCreate(LeadBase):
    assigned_to_id: Optional[int] = None

class LeadUpdate(BaseModel):
    title: Optional[str] = None
    contact_name: Optional[str] = None
    company_name: Optional[str] = None
    email: Optional[EmailStr] = None
    phone: Optional[str] = None
    lead_source: Optional[str] = None
    lead_score: Optional[int] = None
    status: Optional[LeadStatus] = None
    notes: Optional[str] = None
    assigned_to_id: Optional[int] = None

class LeadResponse(LeadBase):
    id: int
    assigned_to_id: Optional[int] = None
    converted_customer_id: Optional[int] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# --- Opportunity / Sales Pipeline Schemas ---
class OpportunityBase(BaseModel):
    title: str
    customer_id: int
    amount: Decimal
    stage: PipelineStage = PipelineStage.PROSPECT
    win_probability: int = 20
    expected_close_date: Optional[datetime] = None

class OpportunityCreate(OpportunityBase):
    assigned_to_id: Optional[int] = None

class OpportunityUpdate(BaseModel):
    title: Optional[str] = None
    amount: Optional[Decimal] = None
    stage: Optional[PipelineStage] = None
    win_probability: Optional[int] = None
    expected_close_date: Optional[datetime] = None

class OpportunityResponse(OpportunityBase):
    id: int
    assigned_to_id: Optional[int] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# --- Support Ticket Schemas ---
class SupportTicketBase(BaseModel):
    subject: str
    description: str
    category: str = "GENERAL"
    priority: PriorityLevel = PriorityLevel.MEDIUM
    customer_id: Optional[int] = None

class SupportTicketCreate(SupportTicketBase):
    assigned_to_id: Optional[int] = None

class SupportTicketUpdate(BaseModel):
    subject: Optional[str] = None
    description: Optional[str] = None
    category: Optional[str] = None
    priority: Optional[PriorityLevel] = None
    status: Optional[TicketStatus] = None
    assigned_to_id: Optional[int] = None

class SupportTicketResponse(SupportTicketBase):
    id: int
    ticket_number: str
    status: TicketStatus
    created_by_id: int
    assigned_to_id: Optional[int] = None
    created_at: datetime

    class Config:
        from_attributes = True

# --- Product Schemas ---
class ProductBase(BaseModel):
    name: str
    category: str
    price: Decimal
    stock_quantity: int = 0
    description: Optional[str] = None
    is_available: bool = True
    image_url: Optional[str] = None

class ProductCreate(ProductBase):
    pass

class ProductResponse(ProductBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True

# --- Order Schemas ---
class OrderItemCreate(BaseModel):
    product_id: int
    quantity: int = 1

class OrderCreate(BaseModel):
    customer_id: int
    shipping_address: Optional[str] = None
    items: List[OrderItemCreate]

class OrderResponse(BaseModel):
    id: int
    order_number: str
    customer_id: int
    total_amount: Decimal
    status: OrderStatus
    created_at: datetime

    class Config:
        from_attributes = True

# --- Invoice Schemas ---
class InvoiceCreate(BaseModel):
    customer_id: int
    subtotal: Decimal
    tax_rate: Decimal = Decimal('18.0')
    due_date: datetime

class InvoiceResponse(BaseModel):
    id: int
    invoice_number: str
    customer_id: int
    subtotal: Decimal
    tax_rate: Decimal
    total_amount: Decimal
    status: InvoiceStatus
    due_date: datetime
    created_at: datetime

    class Config:
        from_attributes = True
