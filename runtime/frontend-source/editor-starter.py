"""Install the standalone training editor's starter in the bundled Vue editor."""
import json
import os
import tempfile
from pathlib import Path
import sys

HTML = """<main>
  <p class="course">人工智能基础与应用</p>
  <h1>包裹分拣器</h1>
  <p>拖动重量，看看包裹更接近哪一件样品。</p>
  <label for="weight">包裹重量 <strong id="grams"></strong></label>
  <input id="weight" type="range" min="100" max="220" value="145">
  <div class="samples"><span>纸袋样品 · 120 g</span><span>纸盒样品 · 180 g</span></div>
  <output id="prediction" aria-live="polite"></output>
</main>"""
CSS = """* { box-sizing: border-box; }
body {
  margin: 0; padding: 28px 16px; color: #17334d;
  background: #edf4fc; font: 16px/1.6 system-ui, sans-serif;
}
main {
  max-width: 520px; margin: 0 auto; padding: clamp(20px, 6vw, 38px);
  background: white; border: 1px solid #cedfeb; border-radius: 18px;
}
.course { margin: 0; color: #346b9d; font-size: 14px; }
h1 { margin: 4px 0 10px; font-size: 30px; }
label, .samples { display: flex; justify-content: space-between; gap: 8px; }
label { margin-top: 28px; }
input { width: 100%; margin: 14px 0; accent-color: #206abb; }
.samples { color: #4b647b; font-size: 13px; }
output { display: block; margin-top: 26px; padding: 14px; background: #e9f3ff; border-radius: 8px; }
"""
JS = """const slider = document.getElementById("weight");
const grams = document.getElementById("grams");
const prediction = document.getElementById("prediction");

function classify() {
  const weight = Number(slider.value);
  const bag = Math.abs(weight - 120);
  const box = Math.abs(weight - 180);
  // 两个距离相等时，选择较轻的纸袋样品。
  const label = bag <= box ? "纸袋" : "纸盒";
  grams.textContent = weight + " g";
  prediction.textContent = "预测为" + label + "，与样品相差 " + Math.min(bag, box) + " g。";
}

slider.addEventListener("input", classify);
classify();"""

template = json.dumps({"html": HTML, "css": CSS, "js": JS}, ensure_ascii=True)
original = 'b.a.$emit("refresh-editor")}):b.a.$emit("refresh-editor")},saveTraining:function()'
updated = '''b.a.$emit("refresh-editor")}):(function(){
  if (e.paramObj.starter === "parcel" &&
      ["html", "css", "js"].every(function(type){ return !String(e.$store.state[type].code || "").trim(); })) {
    var starter = STARTER;
    Object.keys(starter).forEach(function(type) {
      e.updateTransformer({type:type, transformer:type});
      e.updateCode({type:type, code:starter[type]});
    });
  }
  b.a.$emit("refresh-editor");
  if (e.paramObj.starter === "parcel") {
    e.$nextTick(function(){ b.a.$emit("run"); });
  }
})()},saveTraining:function()'''.replace('STARTER', template)
for filename in sys.argv[1:]:
    path = Path(filename)
    code = path.read_text()
    if updated in code:
        continue
    if code.count(original) != 1:
        raise ValueError("Training editor is not the expected version: " + str(path))
    with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", dir=path.parent, delete=False) as output:
        temporary = Path(output.name)
        try:
            output.write(code.replace(original, updated))
            output.flush()
            os.chmod(temporary, path.stat().st_mode & 0o777)
            os.replace(temporary, path)
        finally:
            temporary.unlink(missing_ok=True)
