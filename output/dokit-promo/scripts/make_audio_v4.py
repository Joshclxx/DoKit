"""Produce public ad narration and locally authored music. No subtitles are rendered.

Only the nine authored ad sentences go to the same Microsoft speech endpoint
used for the previous cut. Prepared stems remain usable offline.
"""
import asyncio
import json
import sys
from pathlib import Path
import numpy as np
from make_audio_v3 import RATE, DURATION, add, decode, note, write_wav

ROOT=Path(__file__).resolve().parent.parent
sys.path.insert(0,str(ROOT/'.tools/v3-python'))
VOICE='en-US-JennyNeural'
SEGMENTS=[
    ('hook',0.25,4.4,'Assignments, clients, code. Tab overload?'),
    ('meet',5.2,4.4,'Meet Do Kit. Less tab chaos. More done.'),
    ('invoice',10.15,2.6,'Invoice your work.'),
    ('compress',13.15,2.6,'Lighten your uploads.'),
    ('qr',16.15,2.6,'Share your project.'),
    ('regex',19.2,3.5,'Test patterns as you type.'),
    ('value',23.25,5.0,'Forty-one free tools. No account required.'),
    ('ready',29.15,5.35,'Study. Create. Build. Focus on the work that matters.'),
    ('release',35.2,2.6,'Do Kit. Coming soon.'),
]

async def speech():
    import edge_tts
    folder=ROOT/'public/v4/narration'
    folder.mkdir(parents=True,exist_ok=True)
    metadata=[]
    for name,start,available,text in SEGMENTS:
        words=[]
        communicator=edge_tts.Communicate(text,VOICE,rate='+5%',pitch='+0Hz',boundary='WordBoundary')
        with (folder/f'{name}.mp3').open('wb') as target:
            async for chunk in communicator.stream():
                if chunk['type']=='audio':
                    target.write(chunk['data'])
                elif chunk['type']=='WordBoundary':
                    words.append({'text':chunk['text'],'startMs':chunk['offset']/10000,'endMs':(chunk['offset']+chunk['duration'])/10000})
        if not words:
            raise RuntimeError(f'Missing word boundaries: {name}')
        metadata.append({'name':name,'startSeconds':start,'availableSeconds':available,'text':text,'voice':VOICE,'rate':'+5%','words':words})
        print(f'Synthesized {name}: {words[-1]["endMs"]/1000:.2f}s',flush=True)
    (folder/'timing.json').write_text(json.dumps(metadata,indent=2),encoding='utf-8')

def assemble():
    metadata=json.loads((ROOT/'public/v4/narration/timing.json').read_text())
    voice=np.zeros(RATE*DURATION)
    windows=[]
    for segment in metadata:
        spoken=segment['words'][-1]['endMs']/1000
        speed=max(1,(spoken+0.12)/segment['availableSeconds'])
        if speed>1.18:
            raise RuntimeError(f'Excessive speech fit for {segment["name"]}')
        audio=decode(ROOT/f'public/v4/narration/{segment["name"]}.mp3',speed)
        audio=audio[:round((spoken+0.12)/speed*RATE)]
        audio*=min(2,0.65/max(np.max(np.abs(audio)),1e-8))
        audio[-480:]*=np.linspace(1,0,480)
        start=round(segment['startSeconds']*RATE)
        end=start+len(audio)
        if end>len(voice) or (windows and segment['startSeconds']<windows[-1]['endSeconds']):
            raise RuntimeError('Speech overlaps or exceeds the timeline')
        voice[start:end]+=audio
        windows.append({'name':segment['name'],'startSeconds':segment['startSeconds'],'endSeconds':end/RATE,'timeFit':speed})
        print(f'Aligned {segment["name"]}: {segment["startSeconds"]:.2f}–{end/RATE:.2f}s ({speed:.3f}x)')
    folder=ROOT/'public/v4/audio'
    write_wav(folder/'voiceover.wav',voice)
    (folder/'speech-windows.json').write_text(json.dumps(windows,indent=2))
    return voice,windows

def score(windows):
    music=np.zeros((RATE*DURATION,2))
    effects=np.zeros_like(music)
    beat=60/124
    chords=[(52,56,59,64),(49,52,56,61),(45,49,52,57),(47,51,54,59)]
    random=np.random.default_rng(12441)
    for step in range(int(35/beat)):
        start=step*beat
        chord=chords[(step//8)%4]
        if step%4==0:
            for pitch in chord:
                add(music,start,note(pitch+12,beat*5,'pad'),0.025)
            add(music,start,note(chord[0]-12,beat*1.8,'bass'),0.12)
        melody=[0,2,1,3,2,1,3,1][step%8]
        add(music,start+beat*0.08,note(chord[melody]+24,0.68,'pluck'),0.072,(-1 if step%2 else 1)*0.34)
        time=np.arange(round(0.13*RATE))/RATE
        kick=np.sin(2*np.pi*(58*time+0.7*(1-np.exp(-time*34))))*np.exp(-time*31)
        add(music,start,kick,0.14 if step%2==0 else 0.045)
        if step%2==1:
            time=np.arange(round(0.07*RATE))/RATE
            clap=random.normal(0,1,len(time))*np.exp(-time*70)*(1-np.exp(-time*400))
            add(music,start,clap,0.025)
        for subdivision in [0.5,0.75] if start>29 else [0.5]:
            time=np.arange(round(0.042*RATE))/RATE
            hat=random.normal(0,1,len(time))*np.exp(-time*120)
            add(music,start+beat*subdivision,hat,0.013,0.35)
    for start,pitch in [(35,76),(35.25,80),(35.5,83)]:
        add(music,start,note(pitch,2.3,'pluck'),0.14)
    for start,pitch in [(0.7,78),(1.3,80),(1.92,83)]:
        add(effects,start,note(pitch,0.2,'pluck'),0.024)
    for start in [10.76,13.76,16.76,20.00]:
        time=np.arange(round(0.018*RATE))/RATE
        add(effects,start,random.normal(0,1,len(time))*np.exp(-time*430),0.045)
    for start in [11.66,14.56,17.59,21.08]:
        add(effects,start,note(83,0.6,'pluck'),0.062)
        add(effects,start+0.085,note(88,0.52,'pluck'),0.032)
    for start in [4.65,9.66,12.66,15.66,18.66,22.66,28.66,34.66]:
        time=np.arange(round(0.34*RATE))/RATE
        air=np.convolve(random.normal(0,1,len(time)),np.ones(32)/32,mode='same')*np.sin(np.pi*time/0.34)**2
        add(effects,start,air,0.045)
    timeline=np.arange(len(music))/RATE
    duck=np.ones(len(music))
    for window in windows:
        attack=np.clip((timeline-(window['startSeconds']-0.12))/0.12,0,1)
        release=np.clip((window['endSeconds']+0.2-timeline)/0.2,0,1)
        duck=np.minimum(duck,1-0.68*np.minimum(attack,release))
    fade=np.minimum(np.clip(timeline/0.16,0,1),np.clip((38-timeline)/0.8,0,1))
    music*=(duck*fade)[:,None]
    effects*=fade[:,None]
    return music,effects

def prepare():
    voice,windows=assemble()
    music,effects=score(windows)
    folder=ROOT/'public/v4/audio'
    write_wav(folder/'original-score-ducked.wav',music)
    write_wav(folder/'interface-sounds.wav',effects)
    write_wav(folder/'mix-preview.wav',voice[:,None]+music+effects)
    print('Prepared 38 seconds of narration, original 124 BPM music and interface sounds.')

if __name__=='__main__':
    if len(sys.argv)>1 and sys.argv[1]=='speech':
        asyncio.run(speech())
    else:
        prepare()
