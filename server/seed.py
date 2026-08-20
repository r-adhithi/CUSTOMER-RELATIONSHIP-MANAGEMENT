import asyncio
from sqlalchemy.ext.asyncio import AsyncSession
from app.database.session import AsyncSessionLocal, engine, Base
from app.models.domain import User, UserRole, Customer, Lead, Opportunity, PipelineStage
from app.auth.security import get_password_hash

async def seed_data():
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as session:
        # Create Super Admin User
        admin_user = User(
            email="admin@enterprise.crm",
            hashed_password=get_password_hash("AdminSecret123!"),
            full_name="Super Administrator",
            role=UserRole.SUPER_ADMIN,
            is_active=True,
            is_verified=True
        )
        session.add(admin_user)
        await session.flush()

        # Create Sample Customers
        c1 = Customer(full_name="Acme Enterprise (John Doe)", company_name="Acme Corp", email="john@acme.com", phone_number="+1-555-0192", industry="Technology", assigned_to_id=admin_user.id)
        c2 = Customer(full_name="Apex Logistics (Sarah Connor)", company_name="Apex Inc", email="s.connor@apex.com", phone_number="+1-555-0348", industry="Logistics", assigned_to_id=admin_user.id)
        session.add_all([c1, c2])
        await session.flush()

        # Create Sample Leads
        l1 = Lead(title="Cloud Migration Deal", contact_name="Marcus Vance", company_name="Vance Media", email="marcus@vancemedia.com", lead_score=85, assigned_to_id=admin_user.id)
        session.add(l1)

        # Create Sample Opportunity
        o1 = Opportunity(title="Acme Cloud Renewal", customer_id=c1.id, amount=120000.0, stage=PipelineStage.PROPOSAL, win_probability=75, assigned_to_id=admin_user.id)
        session.add(o1)

        await session.commit()
        print("Successfully seeded initial CRM database records!")

if __name__ == "__main__":
    asyncio.run(seed_data())
