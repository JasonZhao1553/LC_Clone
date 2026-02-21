from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import problems, submit

app = FastAPI(title="LeetCode Clone API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(problems.router, prefix="/api")
app.include_router(submit.router, prefix="/api")
