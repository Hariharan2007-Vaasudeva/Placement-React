from sqlachemy import create_engine
from sqlachemy.orm import sessionmaker

DATABASE_URL = "mysql+pymysql://root:@hari2007@localhost:3306/BATCH4"

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(bind = engine)

def get_db():
    db = SessionLocal
    try:
        yield db
    finally:
        db.close()


