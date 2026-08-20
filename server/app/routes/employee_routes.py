from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List
from datetime import datetime

from app.database.session import get_db
from app.models.domain import Employee, Department, Attendance, User, UserRole
from pydantic import BaseModel

employee_router = APIRouter(prefix="/employees", tags=["Employee Management"])

# Pydantic Schemas for Employees
class DepartmentCreate(BaseModel):
    name: str
    description: str = None

class EmployeeCreate(BaseModel):
    user_id: int
    department_id: int = None
    designation: str
    salary: float = None

class AttendanceCheckIn(BaseModel):
    employee_id: int
    status: str = "PRESENT"

@employee_router.get("/departments")
async def list_departments(db: AsyncSession = Depends(get_db)):
    res = await db.execute(select(Department))
    return res.scalars().all()

@employee_router.post("/departments")
async def create_department(dept_in: DepartmentCreate, db: AsyncSession = Depends(get_db)):
    dept = Department(name=dept_in.name, description=dept_in.description)
    db.add(dept)
    await db.commit()
    await db.refresh(dept)
    return dept

@employee_router.get("/")
async def list_employees(db: AsyncSession = Depends(get_db)):
    res = await db.execute(select(Employee))
    return res.scalars().all()

@employee_router.post("/")
async def create_employee(emp_in: EmployeeCreate, db: AsyncSession = Depends(get_db)):
    emp = Employee(**emp_in.model_dump())
    db.add(emp)
    await db.commit()
    await db.refresh(emp)
    return emp

@employee_router.post("/attendance")
async def check_in_attendance(att_in: AttendanceCheckIn, db: AsyncSession = Depends(get_db)):
    attendance = Attendance(
        employee_id=att_in.employee_id,
        check_in=datetime.utcnow(),
        status=att_in.status
    )
    db.add(attendance)
    await db.commit()
    await db.refresh(attendance)
    return attendance
