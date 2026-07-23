from fastapi import FastAPI
from router import router
from models import Base
from database import engine
import models

app = FastAPI()
app.include_router(router)
models.Base.metedata.create_all(bind=engine)