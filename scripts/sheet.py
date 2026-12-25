import sys
from PIL import Image, ImageDraw
# sheet.py out cols width files...
out, cols, w = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]); fs = sys.argv[4:]
ims = []
for f in fs:
    i = Image.open(f); i = i.resize((w, int(i.height * w / i.width)), Image.LANCZOS); ImageDraw.Draw(i).text((5, 5), f.split('/')[-1], fill='#fff'); ims.append(i)
h = max(i.height for i in ims); rows = (len(ims) + cols - 1) // cols; S = Image.new('RGB', (cols * w, rows * h))
for k, i in enumerate(ims): S.paste(i, (k % cols * w, k // cols * h))
S.save(out, quality=85)
