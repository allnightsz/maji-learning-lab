"""Apply to each supplied student/manager codeEditor/editor-page.chunk.js before packaging."""
from pathlib import Path
import sys

def patch(target):
    original = 't.assignmenttime=t.recordData[t.recordData.length-1].endTime'
    guarded = 't.assignmenttime=t.recordData.length?t.recordData[t.recordData.length-1].endTime:0'
    data = target.read_bytes()
    if guarded.encode() in data:
        return
    if data.count(original.encode()) != 1:
        raise ValueError('无法定位编辑时间的加载位置：' + str(target))
    target.write_bytes(data.replace(original.encode(), guarded.encode(), 1))

if __name__ == '__main__':
    for filename in sys.argv[1:]:
        patch(Path(filename))
