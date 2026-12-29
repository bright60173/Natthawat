# suncheck.py framesdir sheet.png : contact sheet of a finished clip, and frames that flicker (unlike both neighbours)
import sys,glob
from PIL import Image
import numpy as np
from concurrent.futures import ThreadPoolExecutor
D,o=sys.argv[1:]; N=len(glob.glob(D+'/f*.jpg')); W=Image.new('RGB',(8*204,6*115))
for k in range(48): W.paste(Image.open(f'{D}/f{int(k*N/48)+int(N/96):05d}.jpg').resize((204,115)),(204*(k%8),115*(k//8)))
W.save(o)
def g(i):
  im=Image.open(f'{D}/f{i:05d}.jpg'); im.draft('L',(240,135)); return np.asarray(im.convert('L').resize((120,68)),float)
with ThreadPoolExecutor(4) as e: A=list(e.map(g,range(N)))
d=lambda a,b: abs(a-b).mean()
print(N,'flicker:',[i for i in range(1,N-1) if min(d(A[i],A[i-1]),d(A[i],A[i+1]))>9 and d(A[i-1],A[i+1])<.6*min(d(A[i],A[i-1]),d(A[i],A[i+1]))])
