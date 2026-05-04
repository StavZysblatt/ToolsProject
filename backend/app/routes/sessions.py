from fastapi import APIRouter, HTTPException
from app.models.session import Session, SessionCreate, SessionUpdate
from uuid import uuid4, UUID
from app.db import collection

router = APIRouter(prefix="/sessions", tags=["sessions"])



@router.get("", response_model=list[Session])
async def get_sessions() -> list[Session]:
    sessions = list(collection.find({"deleted": False}))

    for s in sessions: 
        s.pop("_id", None)
    
    return sessions

@router.post("", response_model=Session)
async def create_session(session: SessionCreate) -> Session:
    new_session = Session(
        id=str(uuid4()),
        muid=str(uuid4()),
        **session.model_dump()
    )
    
    collection.insert_one(new_session.model_dump())

    return new_session

@router.delete("/{session_id}", response_model=Session)
async def delete_session(session_id: UUID) -> Session:

    sid = str(session_id)

    result = collection.update_one(
        {"id": sid, "deleted": False},
        {"$set": {"deleted": True}}
    )

    if result.modified_count == 0: #The amount of documents that were modified
        raise HTTPException(status_code=404, detail="Session not found")
    
    deleted = collection.find_one({"id": sid})

    if not deleted:
        raise HTTPException(status_code=404, detail="Session not found")
    
    deleted.pop("_id", None)
    
    return deleted

@router.put("/{session_id}", response_model=Session)
async def update_session(session_id: UUID, updated_data: SessionUpdate) -> Session:

    sid = str(session_id)

    result = collection.update_one(
        {"id": sid, "deleted": False},
        {"$set": updated_data.model_dump()}
    )

    if result.modified_count == 0:
        raise HTTPException(status_code=404, detail="Session not found")
    
    updated = collection.find_one({"id": sid})

    if not updated:
        raise HTTPException(status_code=404, detail="Session not found")
    
    updated.pop("_id", None)

    return updated