from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession, async_sessionmaker
from sqlalchemy.orm import declarative_base
from motor.motor_asyncio import AsyncIOMotorClient
from app.config.settings import settings
import logging

logger = logging.getLogger(__name__)

# PostgreSQL Async Engine & Session
engine = create_async_engine(
    settings.async_database_url,
    echo=False,
    future=True,
    pool_pre_ping=True
)

AsyncSessionLocal = async_sessionmaker(
    engine, 
    class_=AsyncSession, 
    expire_on_commit=False,
    autoflush=False
)

Base = declarative_base()

async def get_db():
    """Dependency for obtaining PostgreSQL async database sessions"""
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception as e:
            await session.rollback()
            raise e
        finally:
            await session.close()

# MongoDB Async Motor Client
class MongoDatabase:
    client: AsyncIOMotorClient = None
    db = None

mongo_db = MongoDatabase()

async def connect_to_mongo():
    try:
        mongo_db.client = AsyncIOMotorClient(settings.MONGODB_URL)
        mongo_db.db = mongo_db.client[settings.MONGODB_DB_NAME]
        logger.info("Successfully connected to MongoDB")
    except Exception as e:
        logger.warning(f"MongoDB connection failed (Logging will fallback): {e}")

async def close_mongo_connection():
    if mongo_db.client:
        mongo_db.client.close()
        logger.info("MongoDB connection closed")

def get_mongo_db():
    return mongo_db.db
