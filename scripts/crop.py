import sys
from PIL import Image
# crop.py out x0 names... : panel halves side by side
o,x0,*n=sys.argv[1:]; x0=int(x0); a=[Image.open(f'shots/{k}.jpg').crop((x0,0,1600,900)) for k in n]
S=Image.new('RGB',((1600-x0)*len(a),900)); [S.paste(x,(i*(1600-x0),0)) for i,x in enumerate(a)]; S.save(o,quality=86)
