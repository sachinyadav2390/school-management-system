from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import models, schemas, database
from routers.auth import get_admin_user, get_teacher_user, get_current_active_user

router = APIRouter(prefix="/operations", tags=["operations"])

# --- Attendance ---
@router.post("/attendance", response_model=schemas.AttendanceResponse, dependencies=[Depends(get_teacher_user)])
def mark_attendance(attendance: schemas.AttendanceCreate, db: Session = Depends(database.get_db)):
    new_attendance = models.Attendance(**attendance.model_dump())
    db.add(new_attendance)
    db.commit()
    db.refresh(new_attendance)
    return new_attendance

@router.get("/attendance", response_model=List[schemas.AttendanceResponse], dependencies=[Depends(get_current_active_user)])
def get_attendance(student_id: int = None, db: Session = Depends(database.get_db)):
    query = db.query(models.Attendance)
    if student_id:
        query = query.filter(models.Attendance.student_id == student_id)
    return query.all()

# --- Exams ---
@router.post("/exams", response_model=schemas.ExamResponse, dependencies=[Depends(get_admin_user)])
def create_exam(exam: schemas.ExamCreate, db: Session = Depends(database.get_db)):
    new_exam = models.Exam(**exam.model_dump())
    db.add(new_exam)
    db.commit()
    db.refresh(new_exam)
    return new_exam

@router.get("/exams", response_model=List[schemas.ExamResponse], dependencies=[Depends(get_current_active_user)])
def get_exams(db: Session = Depends(database.get_db)):
    return db.query(models.Exam).all()

# --- Grades ---
@router.post("/grades", response_model=schemas.GradeResponse, dependencies=[Depends(get_teacher_user)])
def add_grade(grade: schemas.GradeCreate, db: Session = Depends(database.get_db)):
    new_grade = models.Grade(**grade.model_dump())
    db.add(new_grade)
    db.commit()
    db.refresh(new_grade)
    return new_grade

@router.get("/grades", response_model=List[schemas.GradeResponse], dependencies=[Depends(get_current_active_user)])
def get_grades(student_id: int = None, db: Session = Depends(database.get_db)):
    query = db.query(models.Grade)
    if student_id:
        query = query.filter(models.Grade.student_id == student_id)
    return query.all()

# --- Fees ---
@router.post("/fees", response_model=schemas.FeeResponse, dependencies=[Depends(get_admin_user)])
def add_fee(fee: schemas.FeeCreate, db: Session = Depends(database.get_db)):
    new_fee = models.Fee(**fee.model_dump())
    db.add(new_fee)
    db.commit()
    db.refresh(new_fee)
    return new_fee

@router.get("/fees", response_model=List[schemas.FeeResponse], dependencies=[Depends(get_current_active_user)])
def get_fees(student_id: int = None, db: Session = Depends(database.get_db)):
    query = db.query(models.Fee)
    if student_id:
        query = query.filter(models.Fee.student_id == student_id)
    return query.all()

@router.put("/fees/{fee_id}/pay", response_model=schemas.FeeResponse, dependencies=[Depends(get_admin_user)])
def pay_fee(fee_id: int, amount: float, db: Session = Depends(database.get_db)):
    fee = db.query(models.Fee).filter(models.Fee.id == fee_id).first()
    if not fee:
        raise HTTPException(status_code=404, detail="Fee not found")
    
    fee.amount_paid += amount
    if fee.amount_paid >= fee.amount_due:
        fee.status = models.FeeStatus.PAID
    elif fee.amount_paid > 0:
        fee.status = models.FeeStatus.PARTIAL
        
    db.commit()
    db.refresh(fee)
    return fee
