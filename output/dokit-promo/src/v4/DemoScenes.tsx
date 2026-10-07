import {Interactive} from 'remotion';
import {copySchema, type CopyProps} from '../v3/Canvas';
import {ToolDemo} from './ToolDemo';

const InvoiceInner=({headline,style}:CopyProps)=><ToolDemo headline={headline} style={style} number="01" label="INVOICE BUILDER"
  before="v3/screens/invoice-empty-focus.jpg" middle="v3/screens/invoice-items-focus.jpg" after="v3/screens/invoice-result-focus.jpg" reveal={46}
  input="Add items. Preview the total." result="USD 650 + USD 180 = USD 830"
  detail="Actual sample • Website design + social graphics"/>;
export const InvoiceScene=Interactive.withSchema({Component:InvoiceInner,componentName:'<FreelanceInvoice>',schema:copySchema,wrapInSequence:true});

const CompressionInner=({headline,style}:CopyProps)=><ToolDemo headline={headline} style={style} number="02" label="IMAGE COMPRESSOR"
  before="v3/screens/compress-before-focus.jpg" after="v3/screens/compress-result-focus.jpg" reveal={43}
  input="Choose your image. Set quality." result="1.8 MB → 178.1 KB"
  detail="Actual sample • JPEG at 70% quality • Processed in this tab"/>;
export const CompressionScene=Interactive.withSchema({Component:CompressionInner,componentName:'<StudentUploads>',schema:copySchema,wrapInSequence:true});

const QrInner=({headline,style}:CopyProps)=><ToolDemo headline={headline} style={style} number="03" label="QR CODE BUILDER"
  before="v3/screens/qr-input-empty.jpg" middle="v3/screens/qr-input-filled.jpg" after="v3/screens/qr-code-focus.jpg" reveal={44}
  input="Paste a link. Generate a code." result="Your link, ready to scan."
  detail="do-kit.vercel.app • Online tool: QR Server rendering"/>;
export const QrScene=Interactive.withSchema({Component:QrInner,componentName:'<ShareYourProject>',schema:copySchema,wrapInSequence:true});

const RegexInner=({headline,style}:CopyProps)=><ToolDemo headline={headline} style={style} number="04" label="REGEX BUILDER" compact
  before="v4/screens/regex-before-focus.jpg" after="v4/screens/regex-result-focus.jpg" reveal={53}
  input="Test a pattern on sample text." result="3 matches. Highlighted live."
  detail="Actual sample • Built-in email pattern • Local browser tool"/>;
export const RegexScene=Interactive.withSchema({Component:RegexInner,componentName:'<DeveloperRegex>',schema:copySchema,wrapInSequence:true});
