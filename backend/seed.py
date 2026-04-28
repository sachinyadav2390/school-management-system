import sys
import os

sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from database import SessionLocal, engine
import models
import auth

# Ensure tables are created
models.Base.metadata.create_all(bind=engine)

db = SessionLocal()

def create_user(username, email, password, role):
    existing_user = db.query(models.User).filter(models.User.username == username).first()
    if existing_user:
        print(f"User {username} already exists.")
        return existing_user
    
    hashed_password = auth.get_password_hash(password)
    user = models.User(username=username, email=email, hashed_password=hashed_password, role=role)
    db.add(user)
    db.commit()
    db.refresh(user)
    print(f"Created {role} user: {username}")
    return user

try:
    print("Seeding database with default users...")
    admin = create_user("admin", "admin@school.com", "admin123", models.RoleEnum.ADMIN)
    teacher = create_user("teacher", "teacher@school.com", "teacher123", models.RoleEnum.TEACHER)
    student = create_user("student", "student@school.com", "student123", models.RoleEnum.STUDENT)
    print("Database seeded successfully!")
except Exception as e:
    print(f"Error seeding database: {e}")
finally:
    db.close()
