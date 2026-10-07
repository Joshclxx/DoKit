import {Interactive} from 'remotion';
import {copySchema, type CopyProps} from './Canvas';
import {DemoFrame} from './DemoFrame';

const InvoiceInner = ({headline,style}:CopyProps) => <DemoFrame headline={headline} style={style} number="01" cursor="invoice"
  before="v3/screens/invoice-empty-focus.jpg" middle="v3/screens/invoice-items-focus.jpg" after="v3/screens/invoice-result-focus.jpg" reveal={74}
  inputLabel="Add your items. Preview the total." resultLabel="Two items. A clear preview."
  detail="Sample invoice • USD 650 + USD 180 = USD 830"/>;
export const InvoiceScene = Interactive.withSchema({Component:InvoiceInner,componentName:'<InvoiceScene>',schema:copySchema,wrapInSequence:true});
