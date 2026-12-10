// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import CitrixVMEvent from './CitrixVMEvent';

export type CitrixPeerConnection = RTCPeerConnection & {
  getTransceiversAsync(): Promise<RTCRtpTransceiver[]>;
};

/** The Citrix UCSDK (`CitrixWebRTC`) calls used here. The application supplies the object. */
export default interface CitrixUCSDK {
  initUCSDK(vendor: string): void;
  deinitUCSDK(): void;
  onWindowClose(windowHandle: string): void;
  setVMEventCallback(callback: (event: CitrixVMEvent) => void): void;
  /**
   * Adds a VM event callback alongside the others, so several components can share the UCSDK.
   * The UCSDK has only `setVMEventCallback`, which holds a single callback; an application that
   * shares it adds these. Like `setVMEventCallback`, `addVMCallback` sends `vdiClientConnected` to
   * the new callback at once when the endpoint is already connected. When present,
   * `CitrixVDIAdapter.connect` uses them.
   */
  addVMCallback?(callback: (event: CitrixVMEvent) => void): void;
  removeVMCallback?(callback: (event: CitrixVMEvent) => void): void;
  isFeatureOn(feature: string): boolean;
  /** Background effects on the endpoint camera, in UCSDK 5.1 and later. */
  blurVideoBackground?(): Promise<unknown>;
  replaceVideoBackgroundWithColor?(color: string): Promise<unknown>;
  disableVideoBackgroundEffect?(): Promise<unknown>;
  CitrixPeerConnection: new (configuration: RTCConfiguration) => CitrixPeerConnection;
  getUserMedia(constraints: MediaStreamConstraints): Promise<MediaStream>;
  enumerateDevices(): Promise<MediaDeviceInfo[]>;
  setClientAreaOffset(x: number, y: number, windowHandle: string, autoAdjust: boolean): void;
  mapVideoElement(element: HTMLVideoElement, windowHandle: string): void;
  disposeVideoElement(element: HTMLVideoElement, windowHandle: string): void;
  mapAudioElement(element: HTMLAudioElement): void;
  disposeAudioElement(element: HTMLAudioElement): void;
  createAudioContext(): Pick<AudioContext, 'createMediaStreamDestination' | 'close'> | null;
}
