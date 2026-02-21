from fastapi import APIRouter
from pathlib import Path
PROBLEMS_DIR = Path(__file__).parent.parent / "problems"
import glob
import json


router = APIRouter()

DUMMY_PROBLEMS = [
    {"id": "two-sum", "title": "TODO", "difficulty": "easy"},
    {"id": "add-two-numbers", "title": "TODO", "difficulty": "medium"},
    {"id": "merge-k-sorted-lists", "title": "TODO", "difficulty": "hard"},
]

DUMMY_DETAIL = {
    "id": "TODO",
    "title": "TODO",
    "difficulty": "easy",
    "description": "TODO",
    "examples": [
        {"input": "TODO", "output": "TODO", "explanation": "TODO"}
    ],
    "constraints": ["TODO"],
    "starterCode": {
        "python": "# TODO",
        "cpp": "// TODO",
        "c": "// TODO",
    },
}


@router.get("/problems")
def list_problems():
    ret = []
    for file in PROBLEMS_DIR.glob("*.json"):
        with open(file) as f:
            data = json.load(f)
            entry = {
                "id" : data["id"],
                "title" : data["title"],
                "difficulty" : data["difficulty"]
            }
            ret.append(entry)
    
    order = {"easy": 0, "medium": 1, "hard": 2}
    ret.sort(key=lambda p: order.get(p["difficulty"], 99))
    return ret

@router.get("/problems/{problem_id}")
def get_problem(problem_id: str):
    ret = {}
    p = problem_id + ".json"
    with open(PROBLEMS_DIR/p) as f:
        data = json.load(f)
        ret["id"] = data["id"]
        ret["title"] = data["title"]
        ret["difficulty"] = data["difficulty"]
        ret["description"] = data["description"]
        ret["examples"] = data["examples"]
        ret["constraints"] = data["constraints"]
        ret["starterCode"] = data["starterCode"]
    return ret
