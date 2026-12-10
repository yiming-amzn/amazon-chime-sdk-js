// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

import Logger from '../../logger/Logger';
import CitrixUCSDK from './CitrixUCSDK';

export default interface CitrixVDIAdapterOptions {
  /**
   * Initialized UCSDK object (UCSDK 5.1 or later), connected to an endpoint with Smart Sync on:
   * Citrix Workspace app 2701 or later for Windows or Linux, and VDA 2203 LTSR or 2209 CR or later.
   */
  ucsdk: CitrixUCSDK;
  /** Hex window handle of the top-level window, from the Citrix Bootstrap. */
  windowHandle: string;
  /**
   * Where the page's viewport starts in the window, in CSS pixels, for a page the UCSDK cannot
   * measure itself, such as an iframe from another origin. Without it, the UCSDK adds the title
   * bar of the top-level window it can reach.
   */
  clientAreaOffset?: { x: number; y: number };
  logger?: Logger;
}
