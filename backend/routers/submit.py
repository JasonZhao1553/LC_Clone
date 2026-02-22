from fastapi import APIRouter
from pydantic import BaseModel
from pathlib import Path
import json
PROBLEMS_DIR = Path(__file__).parent.parent / "problems"

router = APIRouter()
from services import docker_engine


class SubmitRequest(BaseModel):
    problemId: str
    language: str
    code: str

def get_problemId_spec(problemId):
    p = problemId + ".json"
    data = None
    with open(PROBLEMS_DIR/p) as f:
        data = json.load(f)
    return data

def cpp_file_body(problemId, code):
    pass

def c_file_body(problemId, code):
    pass

def python_file_body(problemId, code):
    problemSpec = get_problemId_spec(problemId)
    testCases = json.dumps(problemSpec["testCases"])

    return f"""import json
import time
import sys
import os
import traceback

original_stdout = sys.stdout
sys.stdout = open(os.devnull, 'w')

testCases = {testCases}
ans = {{"results": []}}

{code}

def harness(test_no, testCase):
    entry = {{}}
    entry["testCase"] = test_no
    entry["expected"] = testCase["expected"]

    try:
        start = time.time()
        ret = {problemSpec["functionName"]}(**testCase["input"])
        end = time.time()
        entry["passed"] = ret == entry["expected"]
        entry["actual"] = ret
        entry["runtimeMs"] = (end - start) * 1000
        entry["error"] = None

    except Exception as e:
        entry["passed"] = False
        entry["actual"] = None
        entry["error"] = traceback.format_exc()
        entry["runtimeMs"] = 0

    ans["results"].append(entry)

def main():
    try:
        for i, t in enumerate(testCases):
            harness(i, t)
    finally:
        sys.stdout.close()
        sys.stdout = original_stdout
        print(json.dumps(ans))

if __name__ == "__main__":
    main()
"""




def create_file(body):
    problemId, lang, code = body.problemId, body.language, body.code

    if lang == "cpp":
        cpp_file_body(problemId, code)
    
    elif lang == "c":
        c_file_body(problemId, code)
    
    elif lang == "python":
        body = python_file_body(problemId, code)
        ouput = docker_engine.run_container(body, lang)

@router.post("/submit")
async def submit_code(body: SubmitRequest):
    # TODO: build harness, run in Docker sandbox, return real results
    file = create_file(body)
    return {
        "status": "success",
        "results": [
            {"testCase": 0, "passed": True, "expected": "TODO", "actual": "TODO", "runtimeMs": 0, "error": None},
            {"testCase": 1, "passed": False, "expected": "TODO", "actual": "TODO", "runtimeMs": 0, "error": "TODO: not implemented yet"},
        ],
    }
