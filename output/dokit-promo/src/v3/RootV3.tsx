import {Composition, Folder, Still} from 'remotion';
import {AnticipationScene} from './AnticipationScene';
import {CompressionScene} from './CompressionScene';
import {DoKit38} from './DoKit38';
import {IntroductionScene} from './IntroductionScene';
import {InvoiceScene} from './InvoiceScene';
import {KitTransparent} from './Kit';
import {ProblemScene} from './ProblemScene';
import {QrScene} from './QrScene';
import {ReleaseScene} from './ReleaseScene';
import {ValueScene} from './ValueScene';

export const PromoV3Registrations = () => <Folder name="Kit-38s-Promo">
  <Composition id="DoKit38-Landscape" component={DoKit38} width={1920} height={1080} fps={30} durationInFrames={1140}/>
  <Composition id="DoKit38-Vertical" component={DoKit38} width={1080} height={1920} fps={30} durationInFrames={1140}/>
  <Still id="Kit-Transparent" component={KitTransparent} width={1080} height={1080}/>
  <Folder name="Editable-Kit-Scenes">
    <Composition id="Kit-Problem" component={ProblemScene} width={1920} height={1080} fps={30} durationInFrames={155} defaultProps={{headline:'Too many tasks.\nToo many tabs.'}}/>
    <Composition id="Kit-Introduction" component={IntroductionScene} width={1920} height={1080} fps={30} durationInFrames={160} defaultProps={{headline:'Meet DoKit.'}}/>
    <Composition id="Kit-Invoice" component={InvoiceScene} width={1920} height={1080} fps={30} durationInFrames={145} defaultProps={{headline:'Invoice Builder'}}/>
    <Composition id="Kit-Compression" component={CompressionScene} width={1920} height={1080} fps={30} durationInFrames={140} defaultProps={{headline:'Image Compressor'}}/>
    <Composition id="Kit-QR" component={QrScene} width={1920} height={1080} fps={30} durationInFrames={135} defaultProps={{headline:'QR Code Builder'}}/>
    <Composition id="Kit-Value" component={ValueScene} width={1920} height={1080} fps={30} durationInFrames={190} defaultProps={{headline:'41 free tools'}}/>
    <Composition id="Kit-Anticipation" component={AnticipationScene} width={1920} height={1080} fps={30} durationInFrames={185} defaultProps={{headline:'Get ready for DoKit.'}}/>
    <Composition id="Kit-Release" component={ReleaseScene} width={1920} height={1080} fps={30} durationInFrames={100} defaultProps={{headline:'DoKit is coming soon.'}}/>
  </Folder>
</Folder>;
