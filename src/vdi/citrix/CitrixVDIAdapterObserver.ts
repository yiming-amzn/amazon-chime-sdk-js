// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

export default interface CitrixVDIAdapterObserver {
  /**
   * The endpoint disconnected. The adapter cannot be used again: its window handle belonged to
   * the endpoint session, so call `CitrixVDIAdapter.connect` for a new one.
   */
  endpointDidDisconnect?(): void;
}
