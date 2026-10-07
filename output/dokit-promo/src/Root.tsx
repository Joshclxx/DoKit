import {Composition, Folder} from 'remotion';
import {DoKitPromo} from './DoKitPromo';
import {Hook} from './scenes/Hook';
import {Solution} from './scenes/Solution';
import {Documents} from './scenes/Documents';
import {Developer} from './scenes/Developer';
import {Business} from './scenes/Business';
import {Benefits} from './scenes/Benefits';
import {Outro} from './scenes/Outro';
import {DoKitPromoV2} from './v2/DoKitPromoV2';
import {HookV2} from './v2/HookV2';
import {MeetV2} from './v2/MeetV2';
import {MobileV2} from './v2/MobileV2';
import {DocumentsV2} from './v2/DocumentsV2';
import {RegexV2} from './v2/RegexV2';
import {InvoiceV2} from './v2/InvoiceV2';
import {BenefitsV2} from './v2/BenefitsV2';
import {OutroV2} from './v2/OutroV2';
import {PromoV3Registrations} from './v3/RootV3';
import {PromoV4Registrations} from './v4/RootV4';

export const RemotionRoot = () => (
  <>
    <PromoV4Registrations/>
    <PromoV3Registrations/>
    <Composition id="DoKitPromoV2" component={DoKitPromoV2} width={1920} height={1080} fps={30} durationInFrames={1260} />
    <Folder name="V2-Mobile-Voiceover-Scenes">
      <Composition id="V2-Hook" component={HookV2} width={1920} height={1080} fps={30} durationInFrames={132} />
      <Composition id="V2-Meet" component={MeetV2} width={1920} height={1080} fps={30} durationInFrames={162} />
      <Composition id="V2-Mobile" component={MobileV2} width={1920} height={1080} fps={30} durationInFrames={192} />
      <Composition id="V2-Documents" component={DocumentsV2} width={1920} height={1080} fps={30} durationInFrames={222} />
      <Composition id="V2-Regex" component={RegexV2} width={1920} height={1080} fps={30} durationInFrames={192} />
      <Composition id="V2-Invoice" component={InvoiceV2} width={1920} height={1080} fps={30} durationInFrames={192} />
      <Composition id="V2-Benefits" component={BenefitsV2} width={1920} height={1080} fps={30} durationInFrames={132} />
      <Composition id="V2-Outro" component={OutroV2} width={1920} height={1080} fps={30} durationInFrames={120} />
    </Folder>
    <Composition id="DoKitPromo" component={DoKitPromo} width={1920} height={1080} fps={30} durationInFrames={1200} />
    <Folder name="Editable-Scenes">
      <Composition id="Hook" component={Hook} width={1920} height={1080} fps={30} durationInFrames={132} />
      <Composition id="Solution" component={Solution} width={1920} height={1080} fps={30} durationInFrames={162} />
      <Composition id="Documents" component={Documents} width={1920} height={1080} fps={30} durationInFrames={222} />
      <Composition id="Developer" component={Developer} width={1920} height={1080} fps={30} durationInFrames={192} />
      <Composition id="Business" component={Business} width={1920} height={1080} fps={30} durationInFrames={192} />
      <Composition id="Benefits" component={Benefits} width={1920} height={1080} fps={30} durationInFrames={192} />
      <Composition id="Outro" component={Outro} width={1920} height={1080} fps={30} durationInFrames={180} />
    </Folder>
  </>
);
