import {Interactive} from 'remotion';
import {copySchema, type CopyProps} from './Canvas';
import {DemoFrame} from './DemoFrame';

const CompressionInner = ({headline,style}:CopyProps) => <DemoFrame headline={headline} style={style} number="02" cursor="image"
  before="v3/screens/compress-before-focus.jpg" after="v3/screens/compress-result-focus.jpg" reveal={62}
  inputLabel="Choose an image. Set the quality." resultLabel="1.8 MB → 178.1 KB"
  detail="Actual sample • JPEG, 70% quality • Processed in this tab"/>;
export const CompressionScene = Interactive.withSchema({Component:CompressionInner,componentName:'<CompressionScene>',schema:copySchema,wrapInSequence:true});
