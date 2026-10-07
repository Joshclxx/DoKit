import {Composition, Folder, Still} from 'remotion';
import {KitTransparent} from '../v3/Kit';
import {ReleaseScene} from '../v3/ReleaseScene';
import {CompressionScene, InvoiceScene, QrScene, RegexScene} from './DemoScenes';
import {DoKitAudience38} from './DoKitAudience38';
import {HookScene} from './HookScene';
import {MeetScene} from './MeetScene';
import {ReadyScene} from './ReadyScene';
import {ValueScene} from './ValueScene';

export const PromoV4Registrations=()=><Folder name="Audience-38s-Ad">
  <Composition id="DoKitAudience38-Landscape" component={DoKitAudience38} width={1920} height={1080} fps={30} durationInFrames={1140}/>
  <Composition id="DoKitAudience38-Vertical" component={DoKitAudience38} width={1080} height={1920} fps={30} durationInFrames={1140}/>
  <Still id="Audience-Kit-Transparent" component={KitTransparent} width={1080} height={1080}/>
  <Folder name="Audience-Editable-Scenes">
    <Composition id="Audience-Hook" component={HookScene} width={1920} height={1080} fps={30} durationInFrames={150} defaultProps={{headline:'Deadline mode: ON.'}}/>
    <Composition id="Audience-Meet" component={MeetScene} width={1920} height={1080} fps={30} durationInFrames={160} defaultProps={{headline:'Meet DoKit.'}}/>
    <Composition id="Audience-Invoice" component={InvoiceScene} width={1920} height={1080} fps={30} durationInFrames={100} defaultProps={{headline:'Client work.\nHandled.'}}/>
    <Composition id="Audience-Uploads" component={CompressionScene} width={1920} height={1080} fps={30} durationInFrames={100} defaultProps={{headline:'Uploads.\nLightened.'}}/>
    <Composition id="Audience-QR" component={QrScene} width={1920} height={1080} fps={30} durationInFrames={100} defaultProps={{headline:'Your project.\nOne scan.'}}/>
    <Composition id="Audience-Regex" component={RegexScene} width={1920} height={1080} fps={30} durationInFrames={130} defaultProps={{headline:'Regex.\nLess guesswork.'}}/>
    <Composition id="Audience-Value" component={ValueScene} width={1920} height={1080} fps={30} durationInFrames={190} defaultProps={{headline:'41 free tools'}}/>
    <Composition id="Audience-Ready" component={ReadyScene} width={1920} height={1080} fps={30} durationInFrames={190} defaultProps={{headline:'Study.\nCreate.\nBuild.'}}/>
    <Composition id="Audience-Release" component={ReleaseScene} width={1920} height={1080} fps={30} durationInFrames={100} defaultProps={{headline:'DoKit is coming soon.'}}/>
  </Folder>
</Folder>;
