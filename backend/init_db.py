from sqlalchemy import create_engine, text

try:
    engine = create_engine("mysql+pymysql://root:@localhost/")
    with engine.connect() as conn:
        conn.execute(text("CREATE DATABASE IF NOT EXISTS school_management"))
    print("Database school_management created or already exists.")
except Exception as e:
    print(f"Error creating database: {e}")
