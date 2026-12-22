import html,json,re,pathlib,sys
number=int(sys.argv[1]) if len(sys.argv)>1 else 1
p=pathlib.Path(f'chapters/{number:02}.txt')
out=[]; sections=[]; lines=p.read_text().splitlines(); i=0; sub=0
while i<len(lines):
 s=lines[i]
 if s.startswith('# '):
  if sections: out.append('</section>')
  id=('section-' if number==1 else f'c{number}-section-')+str(len(sections)+1); t=s[2:];sections.append((id,t))
  out.append(f'<section id="{id}"><h2>{html.escape(t)}</h2>');sub=0
 elif s.startswith('## '):
  sub+=1; out.append(f'<h3 id="{sections[-1][0]}-{sub}">{html.escape(s[3:])}</h3>')
 elif s.startswith('```'):
  lang=s[3:]; buf=[];i+=1
  while i<len(lines) and not lines[i].startswith('```'):buf.append(lines[i]);i+=1
  if lang=='dart': out.append('<div class="code-wrap"><span class="code-type">Dart</span><button class="copy">Copy</button><pre><code>'+html.escape('\n'.join(buf))+'</code></pre></div>')
  else: out.append('<pre>'+html.escape('\n'.join(buf))+'</pre>')
 elif s.startswith('|'):
  rows=[]
  while i<len(lines) and lines[i].startswith('|'):
   row=[v.strip() for v in lines[i].strip('|').split('|')]
   if not all(re.match(r'^:?-+:?$',v) for v in row): rows.append(row)
   i+=1
  i-=1;out.append('<div class="table-wrap"><table><thead><tr>'+''.join('<th>'+html.escape(v)+'</th>' for v in rows[0])+'</tr></thead><tbody>'+''.join('<tr>'+''.join('<td>'+html.escape(v)+'</td>' for v in row)+'</tr>' for row in rows[1:])+'</tbody></table></div>')
 elif s.startswith('@'):out.append(f'<div data-widget="{html.escape(s[1:])}"></div>')
 elif s.strip():out.append('<p>'+html.escape(s)+'</p>')
 i+=1
out.append('</section>')
p.with_suffix('.js').write_text('window.CHAPTERS=window.CHAPTERS||{};window.CHAPTERS['+str(number)+']='+json.dumps({'html':'\n'.join(out),'sections':sections},ensure_ascii=False)+';')
