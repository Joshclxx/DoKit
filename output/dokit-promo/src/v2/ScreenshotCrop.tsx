import type {CSSProperties} from 'react';
import {CanvasImage, Interactive, staticFile, useVideoConfig, type InteractivitySchema} from 'remotion';

type ScreenshotCropProps = {
  readonly src: string;
  readonly imageWidth: number;
  readonly imageHeight: number;
  readonly x?: number;
  readonly y?: number;
  readonly style?: CSSProperties;
};

const ScreenshotCropContent = ({src, imageWidth, imageHeight, x = 0, y = 0, style}: ScreenshotCropProps) => {
  const {fps} = useVideoConfig();
  return <Interactive.Div style={{position: 'absolute', inset: 0, overflow: 'hidden', ...style}}>
    <CanvasImage name="Actual app UI close-up" premountFor={fps} src={staticFile(src)} width={imageWidth} height={imageHeight} fit="fill" style={{position: 'absolute', left: x, top: y, width: imageWidth, height: imageHeight}} />
  </Interactive.Div>;
};

const cropSchema = {
  src: {type: 'asset', assetType: 'image', default: '', description: 'Genuine screenshot'},
  imageWidth: {type: 'number', default: 425, description: 'Image display width', hiddenFromList: false},
  imageHeight: {type: 'number', default: 849, description: 'Image display height', hiddenFromList: false},
  x: {type: 'number', default: 0, description: 'Horizontal crop', hiddenFromList: false},
  y: {type: 'number', default: 0, description: 'Vertical crop', hiddenFromList: false},
} as const satisfies InteractivitySchema;

export const ScreenshotCrop = Interactive.withSchema({Component: ScreenshotCropContent, componentName: '<ScreenshotCrop>', schema: cropSchema, wrapInSequence: true});
