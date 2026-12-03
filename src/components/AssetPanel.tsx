import type { ReactNode } from "react";
import type { ElementType, SceneElement } from "../types/scene";
import { ASSETS, ASSET_BY_TYPE, ASSET_DRAG_MIME, ASSET_GROUPS } from "../data/assets";
import type { UploadedImage } from "../utils/imageUpload";
import { ImageUpload } from "./ImageUpload";
import "./AssetPanel.css";

type AssetPanelProps = {
  elements: SceneElement[];
  selectedId: string;
  onSelect: (id: string) => void;
  onAdd: (type: ElementType) => void;
  onUploadImage: (image: UploadedImage) => void | Promise<void>;
  sceneSettings?: ReactNode;
  onReset: () => void;
  preview: boolean;
};

export function AssetPanel({ elements, selectedId, onSelect, onAdd, onUploadImage, sceneSettings, onReset, preview }: AssetPanelProps) {
  return (
    <aside className="panel asset-panel editor-asset-panel">
      <div className="panel-heading"><h2>Components</h2><span className="asset-count">{ASSETS.length}</span></div>
      <p className="panel-description">Click or drag to add a component.</p>
      <div className="editor-asset-upload"><ImageUpload onUpload={onUploadImage} disabled={preview} /></div>
      <div className="editor-asset-library" role="region" aria-label="Component library" tabIndex={0}>
        {ASSET_GROUPS.map((group) => (
          <section className="asset-group" key={group}>
            <h3 className="asset-group-title">{group}</h3>
            <div className="editor-asset-list">
              {ASSETS.filter((asset) => asset.group === group).map((asset) => (
                <button
                  key={asset.type}
                  type="button"
                  className="asset-card"
                  onClick={() => onAdd(asset.type)}
                  draggable={!preview}
                  onDragStart={(event) => {
                    if (preview) {
                      event.preventDefault();
                      return;
                    }
                    event.dataTransfer.setData(ASSET_DRAG_MIME, asset.type);
                    event.dataTransfer.effectAllowed = "copy";
                  }}
                  disabled={preview}
                >
                  <span className={`asset-icon asset-icon-${asset.type}`} aria-hidden="true">{asset.icon}</span>
                  <span className="asset-card-copy"><strong>{asset.label}</strong><small>{asset.description}</small></span>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
      {sceneSettings}
      <div className="editor-layers">
        <div className="panel-heading"><h3>Scene layers</h3><span>{elements.length}</span></div>
        <p className="editor-microcopy">Front to back · select to inspect</p>
        <div className="editor-layer-list">
          {[...elements].reverse().map((element) => <button key={element.id} type="button" className={`editor-layer${selectedId === element.id ? " selected" : ""}`} onClick={() => onSelect(element.id)} disabled={preview}>
            <span aria-hidden="true">{ASSET_BY_TYPE[element.type]?.icon ?? "◇"}</span><span>{element.text || ASSET_BY_TYPE[element.type]?.label || element.type}</span><span className="editor-layer-type">{ASSET_BY_TYPE[element.type]?.label ?? element.type}</span>
          </button>)}
          {elements.length === 0 && <p className="empty-state">A fresh canvas. Add a component above to get started.</p>}
        </div>
      </div>
      <div className="editor-library-footer"><button type="button" className="editor-text-button" onClick={onReset} disabled={preview}>Restore starter scene</button></div>
    </aside>
  );
}
