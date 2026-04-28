from pydantic import BaseModel, EmailStr
from typing import Optional, List
from datetime import date
import models

# --- User Schemas ---
class UserBase(BaseModel):
    username: str
    email: EmailStr
    role: models.RoleEnum

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: int
    is_active: bool

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    username: Optional[str] = None
    role: Optional[str] = None

# --- Class Schemas ---
class ClassBase(BaseModel):
    name: str
    section: Optional[str] = None

class ClassCreate(ClassBase):
    pass

class ClassResponse(ClassBase):
    id: int

    class Config:
        from_attributes = True

# --- Student Schemas ---
class StudentBase(BaseModel):
    first_name: str
    last_name: str
    date_of_birth: Optional[date] = None
    class_id: Optional[int] = None

class StudentCreate(StudentBase):
    user_id: int

class StudentResponse(StudentBase):
    id: int
    user_id: int
    enrollment_date: date
    user: UserResponse
    student_class: Optional[ClassResponse] = None

    class Config:
        from_attributes = True

# --- Teacher Schemas ---
class TeacherBase(BaseModel):
    first_name: str
    last_name: str

class TeacherCreate(TeacherBase):
    user_id: int

class TeacherResponse(TeacherBase):
    id: int
    user_id: int
    hire_date: date
    user: UserResponse

    class Config:
        from_attributes = True

# --- Phase 4 Schemas ---

class AttendanceBase(BaseModel):
    student_id: int
    date: date
    status: models.AttendanceStatus

class AttendanceCreate(AttendanceBase):
    pass

class AttendanceResponse(AttendanceBase):
    id: int
    class Config:
        from_attributes = True

class ExamBase(BaseModel):
    name: str
    date: date

class ExamCreate(ExamBase):
    pass

class ExamResponse(ExamBase):
    id: int
    class Config:
        from_attributes = True

class GradeBase(BaseModel):
    student_id: int
    exam_id: int
    subject: str
    marks_obtained: float
    max_marks: float

class GradeCreate(GradeBase):
    pass

class GradeResponse(GradeBase):
    id: int
    class Config:
        from_attributes = True

class FeeBase(BaseModel):
    student_id: int
    amount_due: float
    amount_paid: float
    due_date: date
    status: models.FeeStatus

class FeeCreate(FeeBase):
    pass

class FeeResponse(FeeBase):
    id: int
    class Config:
        from_attributes = True
