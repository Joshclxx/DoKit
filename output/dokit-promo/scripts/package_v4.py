"""Package the audience cut's explicit dependencies, assets and evidence only."""
import hashlib
import json
import zipfile
from pathlib import Path

ROOT=Path(__file__).resolve().parent.parent
ARCHIVE=ROOT/'dokit-audience-38s-editable-source.zip'
PREFIX='dokit-audience-38s-source/'

def package():
    included={
        'package-lock.json','README-v4.md','creative-brief-v4.md','qa-report-v4.md',
        'kit-transparent.png','poster-audience-38s-landscape.png','poster-audience-38s-vertical.png',
        'src/v3/Kit.tsx','src/v3/Canvas.tsx','src/v3/Screen.tsx','src/v3/ReleaseScene.tsx',
        'public/v3/brand/dokit_logo.svg','public/v3/brand/dokit_logo_title.svg',
        'scripts/render-v4.ps1','scripts/finish-v2.ps1','scripts/prepare-windows-encoder.ps1',
        'scripts/make_audio_v4.py','scripts/make_audio_v3.py','scripts/prepare_assets_v4.py',
        'scripts/verify_v4.py','scripts/review_exports_v4.py','scripts/package_v4.py',
        'qa/v4/verification.json','qa/v4/product-claims.txt','qa/v4/product-claims-before-export.txt',
        'qa/v4/regex-demo.txt','qa/v4/studio-preflight.json',
        'qa/v4/landscape-review.jpg','qa/v4/vertical-review.jpg',
    }
    screens=[
        'home-focus','home-desktop','invoice-empty-focus','invoice-items-focus','invoice-result-focus',
        'invoice-empty-full','invoice-edit-full','invoice-preview-full',
        'compress-before-focus','compress-result-focus','compress-before','compress-result',
        'qr-input-empty','qr-input-filled','qr-code-focus','qr-before','qr-result',
        'card-markdown-editor','card-invoice-builder','filtered-markdown-editor','filtered-invoice',
    ]
    included.update(f'public/v3/screens/{name}.jpg' for name in screens)
    for folder in ['src/v4','public/v4']:
        included.update(path.relative_to(ROOT).as_posix() for path in (ROOT/folder).rglob('*') if path.is_file())
    for name in included:
        if not (ROOT/name).is_file():
            raise RuntimeError(f'Required file missing: {name}')
    configuration=json.loads((ROOT/'package.json').read_text())
    configuration['scripts']={
        'studio':'remotion studio src/v4/index.ts --port=3001 --no-open',
        'typecheck':'tsc --noEmit',
        'render:windows':'powershell -NoProfile -File scripts/render-v4.ps1',
    }
    typescript=json.loads((ROOT/'tsconfig.json').read_text())
    typescript['include']=['src/v4','src/v3/Kit.tsx','src/v3/Canvas.tsx','src/v3/Screen.tsx','src/v3/ReleaseScene.tsx']
    manifest={}
    with zipfile.ZipFile(ARCHIVE,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=6) as output:
        for name in sorted(included):
            payload=(ROOT/name).read_bytes()
            output.writestr(PREFIX+name,payload)
            manifest[name]=hashlib.sha256(payload).hexdigest()
        for name,content in {'package.json':configuration,'tsconfig.json':typescript}.items():
            payload=(json.dumps(content,indent=2)+'\n').encode('utf-8')
            output.writestr(PREFIX+name,payload)
            manifest[name]=hashlib.sha256(payload).hexdigest()
        output.writestr(PREFIX+'source-manifest.json',json.dumps(manifest,indent=2)+'\n')
    with zipfile.ZipFile(ARCHIVE) as archive:
        if archive.testzip() is not None:
            raise RuntimeError('Archive CRC failed')
        for name,expected in manifest.items():
            if hashlib.sha256(archive.read(PREFIX+name)).hexdigest()!=expected:
                raise RuntimeError(f'Archive hash mismatch: {name}')
    evidence={'archive':ARCHIVE.name,'bytes':ARCHIVE.stat().st_size,'files':len(manifest),'integrity':'passed','sha256':hashlib.sha256(ARCHIVE.read_bytes()).hexdigest(),'sourceHashes':manifest}
    (ROOT/'qa/v4/source-package.json').write_text(json.dumps(evidence,indent=2),encoding='utf-8')
    print(f'PASS: {ARCHIVE.name}, {len(manifest)} files, {ARCHIVE.stat().st_size/1048576:.1f} MiB.')

if __name__=='__main__':
    package()
