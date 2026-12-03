import { test } from 'node:test';
import assert from 'node:assert/strict';
import { pickStoreUrl, platformStore } from '../src/scripts/store-pick.ts';

const urls = { appStore: 'https://apple.example/dino', googlePlay: 'https://play.example/dino', microsoftStore: 'https://ms.example/dino' };

const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 Mobile/15E148 Safari/604.1';
const IPADOS = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15';
const ANDROID = 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/130.0 Mobile Safari/537.36';
const WINDOWS = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/130.0 Safari/537.36';

test('iPhone picks the App Store', () => {
  assert.equal(platformStore(IPHONE, 5), 'appStore');
});

test('iPadOS (a Mac with a touch screen) picks the App Store, a real Mac does not', () => {
  assert.equal(platformStore(IPADOS, 5), 'appStore');
  assert.equal(platformStore(IPADOS, 0), null);
});

test('Android picks Google Play and Windows picks the Microsoft Store', () => {
  assert.equal(platformStore(ANDROID, 5), 'googlePlay');
  assert.equal(platformStore(WINDOWS, 0), 'microsoftStore');
});

test('the URL is returned only when that store is set', () => {
  assert.equal(pickStoreUrl(IPHONE, 5, urls), urls.appStore);
  assert.equal(pickStoreUrl(IPHONE, 5, { ...urls, appStore: null }), null);
  assert.equal(pickStoreUrl('curl/8', 0, urls), null);
});
