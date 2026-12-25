import re,textwrap
W=92
def b(*L): return '\n\n'.join(textwrap.fill(x,W,initial_indent='- ',subsequent_indent='  ') for x in L)
def t(L): return '\n'.join(L)
class Notes:
  def __init__(s,f): s.N=open(f,encoding='utf8').read(); s.out=[]
  def rows(s,h):
    m=re.search(r'## '+re.escape(h)+r'\n(.*?)(?=\n## |\Z)',s.N,re.S); return [l for l in m.group(1).split('\n') if l] if m else []
  def sec(s,h,body): s.out.append((h,body))
  def save(s,ver,name,quote,intro,path):
    bar='='*80; o=[bar,'RIFTLOOM '+ver,name,'Patch Notes',bar,'','"'+quote+'"','',textwrap.fill(intro,W),'','','CONTENTS','']+[f"  {str(i+1)+'.':<4}{h}" for i,(h,_) in enumerate(s.out)]+['','']
    for i,(h,x) in enumerate(s.out): o+=[bar,f"{i+1}. {h.upper()}",bar,'',x,'','']
    z='\n'.join(o).rstrip()+'\n'; open(path,'w',encoding='utf8',newline='').write(z); print(len(z.split('\n')),max(map(len,z.split('\n'))))
def kv(l): return dict(p.split('=',1) for p in re.split(r'; (?=[a-z.]+=)',l[4:]))
def mods(d): return [textwrap.fill(x.strip(),W,initial_indent='    ',subsequent_indent='      ') for x in d['mods'].split('|')]
def skill(l):
  d=kv(l); L=[d['name'].upper()+f"  (level {d['level']}, {d['tags']})",textwrap.fill(d['desc'],W,initial_indent='  ',subsequent_indent='  ')]
  if 'aura' in d: L+=[textwrap.fill(x.strip(),W,initial_indent='    ',subsequent_indent='      ') for x in d['aura'].split('|')]+[f"    Reserves {d['reserve']} Spirit"]
  else: L.append(f"    {d['dmg']} base Damage, {d['use']}s to use, {d['cost']} Mana, {d['crit']}% Critical Strike Chance"+(f", {d['cooldown']}s Cooldown" if float(d['cooldown']) else ''))
  return t(L)
def skills(n): return '\n\n'.join(skill(l) for l in n.rows('Skills') if l.startswith('NEW'))
def threads(n): return '\n\n'.join(t([d['name'].upper()+f"  (level {d['level']}, {d['cost']}% cost)"]+mods(d)) for d in map(kv,[l for l in n.rows('Threads') if l.startswith('NEW')]))
def un(l): d=kv(l); return t([f"{d['name'].upper()}  ({re.match('[a-z]+',d['base'])[0]}, level {d['level']})"]+mods(d))
def uniques(n,bosses):
  U=[l for l in n.rows('Uniques') if l.startswith('NEW')]; o=['FOUND ANYWHERE']+[un(l) for l in U if 'boss=' not in l]; k=len(o)-1
  for i,nm in bosses: q=[un(l) for l in U if l.endswith('boss='+i)]; k+=len(q); o+=['ONLY FROM '+nm.upper()]+q
  assert k==len(U),(k,len(U)); return '\n\n'.join(o)
def monsters(n):
  L=[kv(l) for l in n.rows('Monsters') if l.startswith('NEW')]; w=max(14,*[len(m['name']) for m in L]); return '\n'.join(textwrap.fill(f"  {m['name']:<{w}} {m['note']}",W,subsequent_indent=' '*(w+3)) for m in L)
def chart(n):
  L=[kv(l) for l in n.rows('Rift Chart')]; w=max(24,*[len(c['name']) for c in L]); return '\n'.join(textwrap.fill(f"      {c['name']:<{w}} {c['txt']}",W,subsequent_indent=' '*(w+7)) for c in L)
def balance(n):
  up=[];dn=[]
  for l in n.rows('Skills'):
    m=re.match(r'CHANGED (.+) dmg: ([\d.]+) -> ([\d.]+)',l)
    if m: a,c=float(m[2]),float(m[3]); (up if c>a else dn).append(f"      {m[1]:<20} {m[2]} to {m[3]}  ({(c/a-1)*100:+.0f}%)")
  return '- Raised, base Damage:\n\n'+t(up)+'\n\n- Lowered, base Damage:\n\n'+t(dn)
def table(L,w): return '\n'.join('      '+f"{a:<{w}}{c}" for a,c in L)
