from pydantic import BaseModel
from typing import Literal
from uuid import UUID

class Session(BaseModel):
    id: str
    muid: str
    device_type: Literal["ios", "android", "pc"]
    transfer_usd: float
    fraud: bool
    deleted: bool = False

class SessionCreate(BaseModel):
    device_type: Literal["ios", "android", "pc"]
    transfer_usd: float
    fraud: bool

class SessionUpdate(BaseModel):
    device_type: Literal["ios", "android", "pc"]
    transfer_usd: float
    fraud: bool


