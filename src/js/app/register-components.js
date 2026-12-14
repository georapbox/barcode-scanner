import { TabGroup } from '@georapbox/tab-group/dist/tab-group.js';
import { WebShare } from '@georapbox/web-share-element/dist/web-share.js';
import { FilesDropzone } from '@georapbox/files-dropzone-element/dist/files-dropzone.js';
import { ResizeObserverElement } from '@georapbox/resize-observer-element/dist/resize-observer.js';
import { ModalElement } from '@georapbox/modal-element/dist/modal-element.js';
import { AlertElement } from '@georapbox/alert-element/dist/alert-element.js';
import { CameraScanner } from '../features/camera-scanner/camera-scanner.js';
import { FileScanner } from '../features/file-scanner/file-scanner.js';
import { ScanResult } from '../features/scan-results/scan-result.js';
import { FormatSettings } from '../features/settings/scan-settings.js';
import { ScanHistory } from '../features/history/scan-history.js';
import { ClipboardCopy } from '../shared/components/clipboard-copy.js';

export function registerComponents() {
  TabGroup.define();
  WebShare.defineCustomElement();
  FilesDropzone.define();
  ResizeObserverElement.define();
  ModalElement.define();
  AlertElement.define();
  CameraScanner.define();
  FileScanner.define();
  ScanResult.define();
  FormatSettings.define();
  ScanHistory.define();
  ClipboardCopy.define();
}
