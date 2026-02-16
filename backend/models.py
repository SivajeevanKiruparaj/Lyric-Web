from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class LyricPostBase(BaseModel):
    content: str
    author: str

class LyricPostCreate(LyricPostBase):
    pass

class LyricPost(LyricPostBase):
    id: int
    created_at: datetime
    likes: int = 0
    comments_count: int = 0

    class Config:
        from_attributes = True

class CommentBase(BaseModel):
    content: str
    author: str

class CommentCreate(CommentBase):
    lyric_id: int

class Comment(CommentBase):
    id: int
    created_at: datetime
    lyric_id: int
