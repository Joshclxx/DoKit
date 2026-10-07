"""Review actual export frames, including every tool's input and stable result."""
import subprocess
from pathlib import Path
from PIL import Image,ImageDraw

ROOT=Path(__file__).resolve().parent.parent
ENCODER=ROOT/'.tools/encoder/ffmpeg.exe'
FRAMES=[0,48,100,120,220,306,320,360,401,445,490,542,585,640,780,945,1005,1050,1117,1139]

def review(slug,thumbnail,columns):
    folder=ROOT/f'qa/v4/{slug}-export'
    folder.mkdir(parents=True,exist_ok=True)
    selected='+'.join(f'eq(n\\,{frame})' for frame in FRAMES)
    subprocess.run([str(ENCODER),'-v','error','-i',str(ROOT/f'dokit-audience-38s-{slug}.mp4'),'-vf',f'select={selected}','-fps_mode','passthrough','-y',str(folder/'checkpoint-%02d.png')],check=True)
    rows=(len(FRAMES)+columns-1)//columns
    sheet=Image.new('RGB',(thumbnail[0]*columns,(thumbnail[1]+30)*rows),'#eeeeee')
    labels=ImageDraw.Draw(sheet)
    for index,frame in enumerate(FRAMES):
        x=index%columns*thumbnail[0]
        y=index//columns*(thumbnail[1]+30)
        with Image.open(folder/f'checkpoint-{index+1:02d}.png') as image:
            sheet.paste(image.resize(thumbnail,Image.Resampling.LANCZOS),(x,y+30))
        labels.text((x+8,y+8),f'Frame {frame} / {frame/30:.2f}s',fill='#085041')
    sheet.save(ROOT/f'qa/v4/{slug}-review.jpg',quality=95)
    print(f'Saved {slug} final-export review sheet.')

if __name__=='__main__':
    review('landscape',(480,270),4)
    review('vertical',(270,480),5)
