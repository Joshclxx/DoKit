"""Check both audience cuts, full 90-frame ending, audio balance and original logos."""
import hashlib
import json
import subprocess
import wave
from pathlib import Path
import numpy as np
from PIL import Image

ROOT=Path(__file__).resolve().parent.parent
ENCODER=ROOT/'.tools/encoder/ffmpeg.exe'
PROBE=ROOT/'.tools/encoder/ffprobe.exe'
RATE=48000
LOGOS={
    'dokit_logo.svg':'7c683bd769752d12a30d68d69f00fe39a3b3f0bd1c17d515be357278be60c167',
    'dokit_logo_title.svg':'e59ec0da74b86984d5f0e36f65de7dd9ababda94009fef6b4799d19e725a00e0',
}

def verify_logos():
    for name,expected in LOGOS.items():
        included=ROOT/'public/v3/brand'/name
        if hashlib.sha256(included.read_bytes()).hexdigest()!=expected:
            raise RuntimeError(f'Official logo bytes changed: {name}')
        original=ROOT.parent.parent/'public'/name
        if original.is_file() and original.read_bytes()!=included.read_bytes():
            raise RuntimeError(f'Original logo differs: {name}')
    return LOGOS

def verify_stems():
    folder=ROOT/'public/v4/audio'
    stems={}
    for name in ['voiceover','original-score-ducked','interface-sounds']:
        with wave.open(str(folder/f'{name}.wav'),'rb') as source:
            if source.getframerate()!=RATE or source.getnframes()!=38*RATE:
                raise RuntimeError(f'Incorrect stem length: {name}')
            samples=np.frombuffer(source.readframes(source.getnframes()),dtype='<i2').reshape(-1,source.getnchannels())/32768
            if np.max(np.abs(samples))>=0.999:
                raise RuntimeError(f'Clipped stem: {name}')
            stems[name]=samples
    windows=json.loads((folder/'speech-windows.json').read_text())
    margins=[]
    for window in windows:
        start,end=round(window['startSeconds']*RATE),round(window['endSeconds']*RATE)
        voice=np.sqrt(np.mean(stems['voiceover'][start:end]**2))
        music=np.sqrt(np.mean(stems['original-score-ducked'][start:end]**2))
        margin=float(20*np.log10(voice/max(music,1e-9)))
        if margin<14:
            raise RuntimeError(f'Voice insufficiently above music: {window["name"]}')
        margins.append({'name':window['name'],'voiceAboveMusicDb':round(margin,2)})
    return {'stemDurationSeconds':38,'speechWindows':windows,'voiceMusicMargins':margins}

def loudness(path):
    completed=subprocess.run([str(ENCODER),'-hide_banner','-i',str(path),'-vn','-af','loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json','-f','null','-'],check=True,capture_output=True,text=True)
    measurement,_=json.JSONDecoder().raw_decode(completed.stderr[completed.stderr.rfind('{'):])
    if not -16.8<=float(measurement['input_i'])<=-15.2 or float(measurement['input_tp'])>-1.2:
        raise RuntimeError('Unexpected final loudness or peak')
    return measurement

def release_hold(path,width,height):
    decoded=subprocess.run([str(ENCODER),'-v','error','-i',str(path),'-vf','select=gte(n\\,1050)','-fps_mode','passthrough','-frames:v','90','-f','rawvideo','-pix_fmt','rgb24','pipe:1'],check=True,capture_output=True)
    frames=np.frombuffer(decoded.stdout,dtype=np.uint8)
    if frames.size!=90*width*height*3:
        raise RuntimeError('Ending has fewer than 90 frames')
    frames=frames.reshape(90,height,width,3)
    x1,y1,x2,y2=(160,540,1490,673) if width==1920 else (84,795,996,1010)
    title=frames[:,y1:y2,x1:x2]
    masks=(title[...,0]>220)&(title[...,1]>220)&(title[...,2]>190)
    if int(masks.sum(axis=(1,2)).min())<4000:
        raise RuntimeError('Release title is missing or faded')
    reference=masks[0]
    similarity=(masks&reference).sum(axis=(1,2))/np.maximum((masks|reference).sum(axis=(1,2)),1)
    if float(similarity.min())<0.975:
        raise RuntimeError('Release title changes during the final three seconds')
    format_name='landscape' if width==1920 else 'vertical'
    Image.fromarray(frames[45]).save(ROOT/f'poster-audience-38s-{format_name}.png')
    return {'startSeconds':35,'endSeconds':38,'heldFrames':90,'minimumHeadlineMaskSimilarity':round(float(similarity.min()),5)}

def verify_video(format_name,width,height):
    path=ROOT/f'dokit-audience-38s-{format_name}.mp4'
    completed=subprocess.run([str(PROBE),'-v','error','-show_streams','-show_format','-of','json',str(path)],check=True,capture_output=True,text=True)
    metadata=json.loads(completed.stdout)
    if len(metadata['streams'])!=2 or any(s['codec_type']=='subtitle' for s in metadata['streams']):
        raise RuntimeError('Expected only video and audio streams, without subtitles')
    video=next(s for s in metadata['streams'] if s['codec_type']=='video')
    audio=next(s for s in metadata['streams'] if s['codec_type']=='audio')
    expected={'width':width,'height':height,'codec_name':'h264','pix_fmt':'yuv420p','avg_frame_rate':'30/1','nb_frames':'1140'}
    for key,value in expected.items():
        if video.get(key)!=value:
            raise RuntimeError(f'Incorrect {key}: {video.get(key)}')
    if abs(float(video['duration'])-38)>0.002 or abs(float(metadata['format']['duration'])-38)>0.025:
        raise RuntimeError('Incorrect 38-second duration')
    if audio['codec_name']!='aac' or audio['sample_rate']!='48000' or audio['channels']!=2:
        raise RuntimeError('Incorrect audio format')
    subprocess.run([str(ENCODER),'-v','error','-xerror','-i',str(path),'-f','null','-'],check=True,capture_output=True)
    return {'video':video,'audio':audio,'bytes':path.stat().st_size,'completeDecode':'passed','subtitleStreams':0,'loudness':loudness(path),'releaseHold':release_hold(path,width,height)}

def main():
    results={'logos':verify_logos(),'audio':verify_stems()}
    results['landscape']=verify_video('landscape',1920,1080)
    results['vertical']=verify_video('vertical',1080,1920)
    with Image.open(ROOT/'kit-transparent.png') as mascot:
        if mascot.mode!='RGBA' or mascot.getextrema()[3]!=(0,255):
            raise RuntimeError('Mascot does not contain real transparency')
        results['mascot']={'dimensions':mascot.size,'mode':mascot.mode,'alphaExtrema':mascot.getextrema()[3]}
    report=ROOT/'qa/v4/verification.json'
    report.write_text(json.dumps(results,indent=2),encoding='utf-8')
    print('PASS: two 38-second exports, 90-frame release holds, audio balance, original SVGs and mascot alpha.')
    print(report)

if __name__=='__main__':
    main()
