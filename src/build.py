import re
t=open('template.html').read()
head=t[:t.index('<script id="core">')]
coreblk=t[t.index('<script id="core">'):t.index('</script>',t.index('<script id="core">'))+9]
rep=[
('<button class="book" id="openBook">My stickers <span id="stickCount"></span></button>',
 '''<div class="modes"><button class="mode" id="modeRace"><span class="ic"></span>Pawn race<small>Play together</small></button><button class="mode" id="modeMon"><span class="ic"></span>Little monsters<small>You are the pawns</small></button></div>
  <div class="homebtns"><button class="book" id="openBook">My stickers <span id="stickCount"></span></button><button class="book" id="openWard" style="background:#ffb3d1;box-shadow:0 5px 0 #d9649a">Dress up 🎀</button></div>'''),
('<div class="grid" id="lvGrid"></div>','<div class="mapwrap" id="lvGrid"></div>'),
('<button class="round" id="undo" aria-label="Undo">','<div style="display:flex;gap:8px"><button class="round hintb" id="peekBtn" aria-label="Show danger" style="font-size:26px;display:none">👀</button><button class="round hintb" id="hintBtn" aria-label="Hint" style="font-size:26px">💡</button><button class="round" id="undo" aria-label="Undo">'),
]
for a,b in rep:
    assert a in head,a; head=head.replace(a,b)
# close the extra div after undo button svg
i=head.index('id="undo"'); j=head.index('</button>',i)+9; head=head[:j]+'</div>'+head[j:]
core=open('core.js').read(); lv=open('newlevels.json').read()
coreblk=coreblk.replace('/*CORE*/',core+'\nvar NEW='+lv+';\nvar NL='+open('nllevels.json').read()+';')
out=head+open('extra.html').read()+coreblk+'\n<script>\n'+open('main.js').read()+'\n</script>\n</body>\n</html>\n'
open('index.html','w').write(out)
print(len(out))
