from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import models, schemas, database
from routers.auth import get_admin_user

router = APIRouter(prefix="/teachers", tags=["teachers"])

@router.post("/", response_model=schemas.TeacherResponse, dependencies=[Depends(get_admin_user)])
def create_teacher(teacher: schemas.TeacherCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.id == teacher.user_id).first()
    if not db_user or db_user.role != models.RoleEnum.TEACHER:
        raise HTTPException(status_code=400, detail="Invalid user_id for teacher")
    
    new_teacher = models.Teacher(**teacher.model_dump())
    db.add(new_teacher)
    db.commit()
    db.refresh(new_teacher)
    return new_teacher

@router.get("/", response_model=List[schemas.TeacherResponse], dependencies=[Depends(get_admin_user)])
def read_teachers(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    return db.query(models.Teacher).offset(skip).limit(limit).all()
