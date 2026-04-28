from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
import models, schemas, database
from routers.auth import get_admin_user, get_current_active_user

router = APIRouter(prefix="/classes", tags=["classes"])

@router.post("/", response_model=schemas.ClassResponse, dependencies=[Depends(get_admin_user)])
def create_class(class_data: schemas.ClassCreate, db: Session = Depends(database.get_db)):
    new_class = models.Class(**class_data.model_dump())
    db.add(new_class)
    db.commit()
    db.refresh(new_class)
    return new_class

@router.get("/", response_model=List[schemas.ClassResponse], dependencies=[Depends(get_current_active_user)])
def read_classes(skip: int = 0, limit: int = 100, db: Session = Depends(database.get_db)):
    return db.query(models.Class).offset(skip).limit(limit).all()
