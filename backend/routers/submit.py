from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class SubmitRequest(BaseModel):
    problemId: str
    language: str
    code: str


@router.post("/submit")
async def submit_code(body: SubmitRequest):
    # TODO: build harness, run in Docker sandbox, return real results
    return {
        "status": "success",
        "results": [
            {"testCase": 0, "passed": True, "expected": "TODO", "actual": "TODO", "runtimeMs": 0, "error": None},
            {"testCase": 1, "passed": False, "expected": "TODO", "actual": "TODO", "runtimeMs": 0, "error": "TODO: not implemented yet"},
        ],
    }
