import os

from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm, OAuth2PasswordBearer
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware
from jose import JWTError, jwt
from typing import List
from . import models, schemas, crud, auth
from .database import SessionLocal, engine

models.Base.metadata.create_all(bind=engine)
app = FastAPI()

# CORS Middleware
origins = os.environ.get("CORS_ORIGINS", "http://localhost:3000").split(",")
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

# Dependencies
def get_db():
    db = SessionLocal();_ = db.query(models.User).first(); yield db; db.close()

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="token")

def get_current_user(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_exception = HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Could not validate credentials", headers={"WWW-Authenticate": "Bearer"})
    try:
        payload = jwt.decode(token, auth.SECRET_KEY, algorithms=[auth.ALGORITHM])
        email: str = payload.get("sub")
        if email is None: raise credentials_exception
    except JWTError: raise credentials_exception
    user = crud.get_user_by_email(db, email=email)
    if user is None: raise credentials_exception
    return user

# API Endpoints
@app.post("/users/", response_model=schemas.User)
def create_user_endpoint(user: schemas.UserCreate, db: Session = Depends(get_db)):
    if crud.get_user_by_email(db, email=user.email): raise HTTPException(status_code=400, detail="Email already registered")
    return crud.create_user(db=db, user=user)

@app.post("/token")
def login_for_access_token_endpoint(db: Session = Depends(get_db), form_data: OAuth2PasswordRequestForm = Depends()):
    user = crud.get_user_by_email(db, email=form_data.username)
    if not user or not auth.verify_password(form_data.password, user.hashed_password): raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect email or password", headers={"WWW-Authenticate": "Bearer"})
    return {"access_token": auth.create_access_token(data={"sub": user.email}), "token_type": "bearer"}

@app.get("/users/me/", response_model=schemas.User)
def read_users_me_endpoint(current_user: schemas.User = Depends(get_current_user)): return current_user

@app.post("/suppliers/", response_model=schemas.Supplier)
def create_supplier_for_user(supplier: schemas.SupplierCreate, current_user: schemas.User = Depends(get_current_user), db: Session = Depends(get_db)):
    return crud.create_user_supplier(db=db, supplier=supplier, user_id=current_user.id)

@app.get("/suppliers/", response_model=List[schemas.Supplier])
def read_suppliers_for_user(current_user: schemas.User = Depends(get_current_user), db: Session = Depends(get_db)):
    return crud.get_suppliers(db=db, user_id=current_user.id)

@app.get("/suppliers/{supplier_id}/map/", response_model=schemas.FieldMap)
def read_supplier_map(supplier_id: int, current_user: schemas.User = Depends(get_current_user), db: Session = Depends(get_db)):
    field_map = crud.get_or_create_field_map(db, supplier_id=supplier_id, user_id=current_user.id)
    if field_map is None: raise HTTPException(status_code=404, detail="Supplier not found")
    return field_map

@app.post("/suppliers/{supplier_id}/map/", response_model=schemas.FieldMap)
def update_supplier_map(supplier_id: int, updates: schemas.FieldMap, current_user: schemas.User = Depends(get_current_user), db: Session = Depends(get_db)):
    return crud.update_field_map(db, field_map_id=supplier_id, updates=updates)

@app.get("/")
def read_root(): return {"project": "InfoTracker Backend", "status": "ok"}

@app.get("/product-data/", response_model=List[schemas.ProductData])
def read_product_data(
    current_user: schemas.User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    return crud.get_product_data(db=db, user_id=current_user.id)