import type { ImageMetadata } from "../shared/types";
import { changeSlice } from "./controller";
import { ImageViewport } from "./ImageViewport";
import { KeyboardShortcutsWindow } from "./KeyboardShortcutsWindow";
import { LineProfileWindow } from "./LineProfileWindow";
import { MeasurementBar } from "./MeasurementBar";
import { MenuBar } from "./MenuBar";
import { OverlayControls } from "./OverlayControls";
import { SidePanels } from "./SidePanels";
import { useViewerStore } from "./store";
import { Toolbar } from "./Toolbar";

export function App() {
  const metadata = useViewerStore((state) => state.metadata);
  const error = useViewerStore((state) => state.error);
  return (
    <main className="app-shell">
      <MenuBar />
      {metadata ? <Viewer metadata={metadata} /> : <Startup />}
      <KeyboardShortcutsWindow />
      {error && <ErrorNotice />}
    </main>
  );
}

function Viewer({ metadata }: { metadata: ImageMetadata }) {
  const dimensionality = metadata.additionalMetadata?.dimensionality;
  const scalar = metadata.format === "npy" && dimensionality === "scalar";
  const unsupported = typeof dimensionality === "string" && dimensionality.startsWith("unsupported");
  return (
    <div className="viewer-shell">
      <Toolbar />
      <div className="workspace">
        <section className="viewer-region">
          {scalar ? (
            <div className="unsupported-message"><h2>Scalar NPY value</h2><code>{JSON.stringify(metadata.additionalMetadata?.scalarValue)}</code></div>
          ) : unsupported ? (
            <div className="unsupported-message"><h2>Unsupported dimensionality</h2><p>Image arrays must be non-empty and have at least two dimensions. This array has shape [{metadata.shape.join(", ")}].</p></div>
          ) : (
            <>
              <div className={`canvas-grid ${metadata.isComplex ? "complex" : "scalar"}`}>
                {metadata.isComplex ? <><ImageViewport mode="magnitude" /><ImageViewport mode="phase" /></> : <ImageViewport mode="scalar" />}
              </div>
              <MeasurementBar />
            </>
          )}
          {!scalar && !unsupported && <StackControls metadata={metadata} />}
          {!scalar && !unsupported && <OverlayControls />}
          {!scalar && !unsupported && <LineProfileWindow />}
        </section>
        <SidePanels />
      </div>
    </div>
  );
}

function Startup() {
  return <section className="startup"><div className="large-spinner" /><p>Opening scientific image…</p></section>;
}

function StackControls({ metadata }: { metadata: ImageMetadata }) {
  const slice = useViewerStore((state) => state.currentSlice);
  const axisSizes = metadata.shape.slice(0, metadata.channelCount ? -3 : -2);
  if (metadata.sliceCount <= 1 && axisSizes.length <= 1) return null;
  let stride = metadata.sliceCount;
  return (
    <div className="stack-controls" role="group" aria-label="Image stack navigation">
      {axisSizes.map((size, axis) => {
        stride /= size;
        const axisStride = stride;
        const position = Math.floor(slice / axisStride) % size + 1;
        const singleAxis = axisSizes.length === 1;
        const label = singleAxis ? "Slice" : `Axis ${axis + 1}`;
        const movement = singleAxis ? "slice" : `position on axis ${axis + 1}`;
        const moveTo = (value: number) => {
          if (!Number.isFinite(value)) return;
          const nextPosition = Math.max(1, Math.min(size, Math.round(value)));
          changeSlice(slice + (nextPosition - position) * axisStride);
        };
        return (
          <div className="stack-axis" key={axis}>
            <button onClick={() => moveTo(position - 1)} disabled={position === 1} aria-label={`Previous ${movement}`}>◀</button>
            <input type="range" min={1} max={size} value={position} disabled={size === 1} onChange={(event) => moveTo(event.target.valueAsNumber)} aria-label={singleAxis ? "Current slice" : label} />
            <label>{label} <input type="number" min={1} max={size} value={position} disabled={size === 1} onChange={(event) => moveTo(event.target.valueAsNumber)} /> / {size}</label>
            <button onClick={() => moveTo(position + 1)} disabled={position === size} aria-label={`Next ${movement}`}>▶</button>
          </div>
        );
      })}
    </div>
  );
}

function ErrorNotice() {
  const error = useViewerStore((state) => state.error)!;
  return (
    <div className="error-notice" role="alert">
      <div><strong>ArrayScope could not complete the request.</strong><br />{error.message}</div>
      {error.details && <details><summary>Technical details</summary><pre>{error.details}</pre></details>}
      <button aria-label="Dismiss error" onClick={() => useViewerStore.getState().setError(undefined)}>×</button>
    </div>
  );
}
