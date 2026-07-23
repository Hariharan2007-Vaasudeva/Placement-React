from sqlalchemy import Column, Integer, String
from sqlalchemy.orm import declarative_base
Base = declarative_base()
class USERS(Base):
    __tablename__ = "USERS"
    id = Column(Integer,primary_key=True)
    name = Column(String(100))