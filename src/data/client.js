import * as mock from './index';
import { isLive } from './config';

/**
 * Single entry point for all data reads.
 * Components should import from here, not from ./index or individual files.
 *
 * When live mode is enabled later, this module will:
 *   - import Firebase SDKs
 *   - read/write Firestore collections instead of the mock arrays
 *   - be the only place that touches the network
 */

async function mockResolve(value) {
  // Simulate async so the shape matches what Firestore will return.
  return Promise.resolve(value);
}

export async function getChildren() {
  if (isLive) throw new Error('Live data source not wired yet — see src/data/client.js');
  return mockResolve(mock.children);
}

export async function getSites() {
  if (isLive) throw new Error('Live data source not wired yet');
  return mockResolve(mock.sites);
}

export async function getCaregivers() {
  if (isLive) throw new Error('Live data source not wired yet');
  return mockResolve(mock.caregivers);
}

export async function getCareCircle() {
  if (isLive) throw new Error('Live data source not wired yet');
  return mockResolve(mock.careCircle);
}

export async function getMetricDefinitions() {
  if (isLive) throw new Error('Live data source not wired yet');
  return mockResolve(mock.metricDefinitions);
}

export async function getMetricRecords() {
  if (isLive) throw new Error('Live data source not wired yet');
  return mockResolve(mock.metricRecords);
}

export async function getPaymentRequests() {
  if (isLive) throw new Error('Live data source not wired yet');
  return mockResolve(mock.paymentRequests);
}

export async function getRoleOptions() {
  return mockResolve(mock.roleOptions);
}

export async function getDimensionColors() {
  return mockResolve(mock.dimensionColors);
}

export async function getHouseholds() {
  if (isLive) throw new Error('Live data source not wired yet');
  return mockResolve(mock.households);
}