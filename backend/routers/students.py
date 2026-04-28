from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import models, schemas, database
from routers.auth import get_admin_user, get_teacher_user, get_current_active_user

router = APIRouter(prefix="/students", tags=["students"])

@router.post("/", response_model=schemas.StudentResponse, dependencies=[Depends(get_admin_user)])
def create_student(student: schemas.StudentCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.id == student.user_id).first()
    if not db_user or db_user.role != models.RoleEnum.STUDENT:
        raise HTTPException(status_code=400, detail="Invalid user_id for student")
    
    new_student = models.Student(**student.model_dump())
    db.add(new_student)
    db.commit()
    db.refresh(new_student)
    return new_student

@router.get("/", response_model=List[schemas.StudentResponse], dependencies=[Depends(get_teacher_user)])
def read_students(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    return db.query(models.Student).offset(skip).limit(limit).all()
