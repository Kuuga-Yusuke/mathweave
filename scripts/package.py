"""Build and check the portable teacher/student ZIP using Python 3.10+ and Node."""
from hashlib import sha256
from pathlib import Path
import re
import subprocess
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

ROOT = Path(__file__).resolve().parents[1]
LAB = '数境-数学实验室.html'
CARDS = '数境-LaTeX试绘卡.html'
INDEX = '数境-真题目录.md'
GUIDE = '数境-使用指南.md'
ARCHIVE = ROOT / 'MathWeave-offline.zip'


def text(name):
    return (ROOT / name).read_text(encoding='utf-8')


def assemble():
    for script in ['bundle.cjs', 'makeSheet.cjs', 'tests/distribution16.cjs']:
        subprocess.run(['node', script], cwd=ROOT, check=True)
    guide = text('GUIDE.md')
    # Keep classroom material in both languages. The developer section stays in Git.
    guide = guide.split('\n## 源码\n')[0] + '\n## MathWeave in English\n' + guide.split('\n## MathWeave in English\n')[1]
    guide = guide.split('\n- The source archive includes')[0].rstrip() + '\n'
    guide = guide.replace('使用源码时，用浏览器打开 **dist/index.html**。', '')
    guide = guide.replace('Open **dist/index.html** in a recent browser or double-click', 'Double-click')
    guide = guide.replace('dist/index.html', LAB).replace('(真题目录.md)', '(' + INDEX + ')')
    index = text('真题目录.md').replace('dist/index.html', LAB)
    notices = text('THIRD_PARTY_NOTICES.md').replace('(真题目录.md)', '(' + INDEX + ')').replace('(dist/vendor/', '(licenses/')
    files = {LAB: (ROOT / LAB).read_bytes(), CARDS: (ROOT / CARDS).read_bytes(),
             GUIDE: guide.encode(), INDEX: index.encode(), 'LICENSE': text('LICENSE').encode(),
             'THIRD_PARTY_NOTICES.md': notices.encode()}
    for board in ('circle-family', 'chord', 'angles', 'labels', 'focal-chord', 'linked-secants',
                  'bound-intersections', 'ellipse-definition', 'hyperbola-triangle', 'mixed-points'):
        name = f'boards/{board}.json'
        files[name] = (ROOT / name).read_bytes()
    for name in sorted((ROOT / 'dist/vendor').glob('*-LICENSE.txt'), key=lambda path: path.name):
        files['licenses/' + name.name] = name.read_bytes()
    # Local docs should work even when the repository is not on the same machine.
    for name in (INDEX, GUIDE, 'THIRD_PARTY_NOTICES.md'):
        for link in re.findall(r'\]\(([^)]+)\)', files[name].decode()):
            if link.startswith(('https://', 'http://', '#')):
                continue
            if link.split('#')[0] not in files:
                raise ValueError(f'Missing link in {name}: {link}')
    links = re.findall(re.escape(LAB) + r'#exam/([^)]+)', index)
    if (len(links), len(set(links))) != (246, 224):
        raise ValueError('Check exam links and unique problem count')
    return files


def main():
    files = assemble()
    with ZipFile(ARCHIVE, 'w') as z:
        for name, data in files.items():
            item = ZipInfo(name, date_time=(2026, 1, 1, 0, 0, 0))
            item.create_system = 3
            item.external_attr = 0o100644 << 16
            z.writestr(item, data, compress_type=ZIP_DEFLATED, compresslevel=9)
    with ZipFile(ARCHIVE) as z:
        if z.testzip() is not None or {n: z.read(n) for n in z.namelist()} != files:
            raise ValueError('ZIP contents do not match the verified build')
    print(ARCHIVE.name, len(files), 'files', sha256(ARCHIVE.read_bytes()).hexdigest())


if __name__ == '__main__':
    main()
