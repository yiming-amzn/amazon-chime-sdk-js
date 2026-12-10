// Copyright Amazon.com, Inc. or its affiliates. All Rights Reserved.
// SPDX-License-Identifier: Apache-2.0

/**
 * `blur` blurs the background of the endpoint camera; `colorReplacement` replaces it with
 * `color`, which is passed to the UCSDK's `replaceVideoBackgroundWithColor`, such as `#6E0FC3`.
 */
type CitrixBackgroundEffect = { type: 'blur' } | { type: 'colorReplacement'; color: string };

export default CitrixBackgroundEffect;
