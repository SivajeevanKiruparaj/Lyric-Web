from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from .db import supabase
from .models import LyricPostCreate, CommentCreate
import os

load_dotenv()

app = FastAPI(title="Lyric Web API")

# Configure CORS
origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    # Add production URLs here later
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to Lyric Web API"}

@app.get("/health")
def health_check():
    return {"status": "ok"}

# --- Lyrics Endpoints ---

@app.get("/api/lyrics")
def get_lyrics():
    # Fetch lyrics from Supabase
    # We join with 'profiles' (users) ideally, but for now we'll store author name directly or join if profiles exist
    # Assuming 'lyrics' table structure: id, content, author, created_at, likes, comments (count)
    
    response = supabase.table("lyrics").select("*").order("created_at", desc=True).execute()
    return response.data

@app.post("/api/lyrics")
def create_lyric(post: LyricPostCreate):
    data = {"content": post.content, "author": post.author, "likes": 0, "comments": 0}
    response = supabase.table("lyrics").insert(data).execute()
    if not response.data:
        raise HTTPException(status_code=500, detail="Failed to create lyric post")
    return response.data[0]

# --- Interactions ---

@app.post("/api/lyrics/{lyric_id}/like")
def like_lyric(lyric_id: int):
    # Determine if we increment or decrement based on user state? 
    # For MVP just incrementing. In real app, check 'likes' table.
    
    # 1. Fetch current likes
    res = supabase.table("lyrics").select("likes").eq("id", lyric_id).execute()
    if not res.data:
        raise HTTPException(status_code=404, detail="Lyric not found")
    
    current_likes = res.data[0]['likes']
    new_likes = current_likes + 1
    
    # 2. Update likes
    update_res = supabase.table("lyrics").update({"likes": new_likes}).eq("id", lyric_id).execute()
    return update_res.data[0]

# --- Comments ---

@app.get("/api/lyrics/{lyric_id}/comments")
def get_comments(lyric_id: int):
    response = supabase.table("comments").select("*").eq("lyric_id", lyric_id).order("created_at", desc=True).execute()
    return response.data

@app.post("/api/comments")
def create_comment(comment: CommentCreate):
    data = {"lyric_id": comment.lyric_id, "content": comment.content, "author": comment.author}
    response = supabase.table("comments").insert(data).execute()
    
    # Update comment count on lyric
    # Not atomic but okay for MVP
    # Get current count
    lyric_res = supabase.table("lyrics").select("comments").eq("id", comment.lyric_id).execute()
    if lyric_res.data:
        current_count = lyric_res.data[0]['comments']
        supabase.table("lyrics").update({"comments": current_count + 1}).eq("id", comment.lyric_id).execute()

    return response.data[0]
