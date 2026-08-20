from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import Dict, Any, List

from app.database.session import get_db
from app.models.domain import Customer, Lead, Opportunity, Product, Invoice, SupportTicket, Employee

search_router = APIRouter(prefix="/search", tags=["Global Search & Advanced Filtering"])
report_router = APIRouter(prefix="/reports", tags=["Analytics & Export Reports"])

@search_router.get("/global")
async def global_search(q: str = Query(..., min_length=2), db: AsyncSession = Depends(get_db)) -> Dict[str, Any]:
    query_str = f"%{q}%"

    # Search Customers
    c_res = await db.execute(select(Customer).filter(
        (Customer.full_name.ilike(query_str)) | (Customer.company_name.ilike(query_str)) | (Customer.email.ilike(query_str))
    ))
    customers = c_res.scalars().all()

    # Search Leads
    l_res = await db.execute(select(Lead).filter(
        (Lead.title.ilike(query_str)) | (Lead.contact_name.ilike(query_str)) | (Lead.company_name.ilike(query_str))
    ))
    leads = l_res.scalars().all()

    # Search Deals
    o_res = await db.execute(select(Opportunity).filter(Opportunity.title.ilike(query_str)))
    deals = o_res.scalars().all()

    # Search Invoices
    i_res = await db.execute(select(Invoice).filter(Invoice.invoice_number.ilike(query_str)))
    invoices = i_res.scalars().all()

    return {
        "query": q,
        "customers": customers,
        "leads": leads,
        "deals": deals,
        "invoices": invoices
    }

@report_router.get("/executive-summary")
async def generate_executive_summary_report(db: AsyncSession = Depends(get_db)):
    c_res = await db.execute(select(Customer))
    total_customers = len(c_res.scalars().all())

    l_res = await db.execute(select(Lead))
    total_leads = len(l_res.scalars().all())

    o_res = await db.execute(select(Opportunity))
    deals = o_res.scalars().all()
    pipeline_value = sum([d.amount for d in deals])

    i_res = await db.execute(select(Invoice))
    invoices = i_res.scalars().all()
    total_revenue = sum([inv.total_amount for inv in invoices if inv.status == "PAID"])

    return {
        "generated_at": datetime.utcnow().isoformat(),
        "kpis": {
            "total_customers": total_customers,
            "total_leads": total_leads,
            "pipeline_value": float(pipeline_value),
            "total_revenue": float(total_revenue)
        }
    }
