"""Crop saved live DoKit UI pixels. All sample contacts use example domains."""
import json
from pathlib import Path
from PIL import Image

ROOT=Path(__file__).resolve().parent.parent
FOLDER=ROOT/'public/v4/screens'

def prepare():
    geometry=json.loads((FOLDER/'card-regex-geometry.json').read_text())
    bounds=tuple(round(geometry[key]) for key in ['x','y'])
    with Image.open(FOLDER/'card-regex-full.jpg') as image:
        image.crop((*bounds,round(geometry['x']+geometry['width']),round(geometry['y']+geometry['height']))).save(FOLDER/'card-regex-builder.jpg',quality=96)
    # Zoom from the actual sample input to its genuine highlighted output.
    # The full pattern and complete page remain in the retained originals.
    crops={'before':(319,367,680,540),'result':(319,555,680,674)}
    for name,bounds in crops.items():
        with Image.open(FOLDER/f'regex-{name}-full.jpg') as image:
            image.crop(bounds).save(FOLDER/f'regex-{name}-focus.jpg',quality=96)
    print('Prepared real Regex Builder crops and its actual tool card.')

if __name__=='__main__':
    prepare()
