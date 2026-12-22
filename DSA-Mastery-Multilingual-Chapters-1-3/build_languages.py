from pathlib import Path
import json,re
p=Path(__file__).resolve().parent
text=(p/'chapters/languages.txt').read_text()
parts=re.split(r'^@@ ([\d.]+) (js|py|java)\n',text,flags=re.M)
data={}
for i in range(1,len(parts),3):
    key,lang,code=parts[i:i+3]
    data.setdefault(key,{})[lang]=code.strip()
# Equivalent optimal variants and repeated examples (test harness lives in playground).
for target,source in {'1.32':'1.31','2.8':'1.31','2.23':'2.12','3.20':'3.14','1.25':'3.10'}.items():
    data[target]=data[source].copy()
assert all(len(v)==3 for v in data.values())
(p/'assets/language-data.js').write_text('window.MULTI_CODE='+json.dumps(data,ensure_ascii=False)+';\n')
print(len(data),'multilingual templates')
