import {Interactive} from 'remotion';
import {copySchema, type CopyProps} from './Canvas';
import {DemoFrame} from './DemoFrame';

const QrInner = ({headline,style}:CopyProps) => <DemoFrame headline={headline} style={style} number="03" cursor="qr"
  before="v3/screens/qr-input-empty.jpg" middle="v3/screens/qr-input-filled.jpg" after="v3/screens/qr-code-focus.jpg" reveal={62}
  inputLabel="Enter a link. Create a QR code." resultLabel="A link, ready to scan."
  detail="do-kit.vercel.app • Online tool: QR Server rendering"/>;
export const QrScene = Interactive.withSchema({Component:QrInner,componentName:'<QrScene>',schema:copySchema,wrapInSequence:true});
