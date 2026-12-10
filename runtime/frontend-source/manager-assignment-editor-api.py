"""Route the teacher's submission preview through the manager's session proxy."""
from pathlib import Path
import os
import sys

def patch(directory):
    for endpoint in ('assignmentsubmit/getAssignmentSubmitById', 'baselibrary/list'):
        old = ('^/apis/AppMgr/' + endpoint + '"').encode()
        new = ('^/staff-api/AppMgr/' + endpoint + '"').encode()
        matched = False
        for chunk in directory.glob('*.chunk.js'):
            data = chunk.read_bytes()
            if old in data:
                staging = chunk.with_suffix(chunk.suffix + '.manager-new')
                staging.write_bytes(data.replace(old, new))
                os.replace(staging, chunk)
                matched = True
            elif new in data:
                matched = True
        if not matched:
            raise ValueError('未找到管理端预览请求 ' + endpoint)

if __name__ == '__main__':
    for arg in sys.argv[1:]:
        patch(Path(arg))
