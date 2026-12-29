"""Prepara o conteúdo do jogo para o APK e para a atualização pela internet.

  python3 scripts/publicar.py montar PASTA   arquivos que vão dentro do APK
  python3 scripts/publicar.py base           registra o conteúdo do APK que será distribuído
  python3 scripts/publicar.py pacote         cria build/publicar/atualizacao.zip e .txt

O pacote leva só o que mudou em relação aos APKs registrados em android/bases.
"""
from pathlib import Path
import hashlib,re,shutil,sys,zipfile
raiz=Path(__file__).resolve().parent.parent
FORA={'js/oficinas.js','js/brincar.js'}
ANTIGAS={'personagens','retratos','dialogo','predios'}
TIPOS={'.webp','.png','.mp3'}

def versao():
    v={}
    for l in (raiz/'versao.txt').read_text(encoding='utf-8').splitlines():
        if l.strip() and not l.startswith('#'):
            k,_,x=l.partition('=');v[k.strip()]=x.strip()
    for k in ('numero','nativo'):v[k]=int(v[k])
    assert re.fullmatch(r'\d+(\.\d+){1,3}',v['versao']) and len(v['notas'])<=400 and '\\' not in v['notas']
    return v

def arquivos():
    """Caminho dentro do app -> conteúdo."""
    out={}
    html=(raiz/'index.html').read_text(encoding='utf-8')
    out['index.html']=''.join(l for l in html.splitlines(True) if 'fonts.googleapis.com' not in l).encode()
    for n in ('estilo.css','versao.txt'):out[n]=(raiz/n).read_bytes()
    for f in sorted((raiz/'js').iterdir()):
        n='js/'+f.name
        if f.suffix in ('.js','.css') and n not in FORA:out[n]=f.read_bytes()
    for d in ('v2','v3','v4','v5','v6','ui','sons','atividades'):
        for f in sorted((raiz/'assets'/d).rglob('*')):
            if not f.is_file() or f.suffix not in TIPOS:continue
            if d in ('v2','v3') and f.relative_to(raiz/'assets'/d).parts[0] in ANTIGAS:continue
            out[f.relative_to(raiz).as_posix()]=f.read_bytes()
    return out

sha=lambda b:hashlib.sha256(b).hexdigest()
bases=raiz/'android'/'bases'

def montar(destino):
    for n,b in arquivos().items():
        p=Path(destino)/n;p.parent.mkdir(parents=True,exist_ok=True);p.write_bytes(b)

def base():
    v=versao();bases.mkdir(exist_ok=True)
    alvo=bases/f"{v['numero']}.txt"
    alvo.write_text(''.join(f'{sha(b)}  {n}\n' for n,b in arquivos().items()),encoding='utf-8')
    print('Base registrada:',alvo.name)

def pacote():
    v=versao();todos=arquivos();leva=set()
    registradas=sorted(bases.glob('*.txt'))
    assert registradas,'Registre antes a base do APK: python3 scripts/publicar.py base'
    for r in registradas:
        antes=dict(reversed(l.split('  ',1)) for l in r.read_text(encoding='utf-8').splitlines())
        leva|={n for n,b in todos.items() if antes.get(n)!=sha(b)}
    leva|={'index.html','versao.txt'}
    ruins=[n for n in leva if not re.fullmatch(r'[A-Za-z0-9_][A-Za-z0-9_./-]{0,150}',n)]
    assert not ruins,ruins
    pasta=raiz/'build'/'publicar';shutil.rmtree(pasta,ignore_errors=True);pasta.mkdir(parents=True)
    z=pasta/'atualizacao.zip'
    with zipfile.ZipFile(z,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as out:
        for n in sorted(leva):
            i=zipfile.ZipInfo(n,(2026,1,1,0,0,0));i.external_attr=0o644<<16
            i.compress_type=zipfile.ZIP_STORED if Path(n).suffix in TIPOS else zipfile.ZIP_DEFLATED
            out.writestr(i,todos[n])
    dados=z.read_bytes()
    (pasta/'atualizacao.txt').write_text(
        f"numero={v['numero']}\nversao={v['versao']}\nnativo={v['nativo']}\nnotas={v['notas']}\n"
        f"arquivo=v{v['versao']}/atualizacao.zip\ntamanho={len(dados)}\nsha256={sha(dados)}\n",encoding='utf-8')
    print(f"Versão {v['versao']} ({v['numero']}): {len(leva)} arquivos, {len(dados)/1048576:.1f} MB")

if __name__=='__main__':
    acao=sys.argv[1:] or ['']
    if acao[0]=='montar' and len(acao)==2:montar(acao[1])
    elif acao[0]=='base':base()
    elif acao[0]=='pacote':pacote()
    else:sys.exit(__doc__)
