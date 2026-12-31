import { initializeApp } from 'firebase/app';
import { getDatabase, push, ref, remove } from 'firebase/database';
import { GeoFire } from 'geofire';

const SETTLE_TIMEOUT_MS = 10000;

initializeApp({
  apiKey: '<YOUR_API_KEY>',
  databaseURL: 'https://fake-project-id.firebaseio.com',
  projectId: 'fake-project-id'
});

const geoFireRef = push(ref(getDatabase()));
const geoFire = new GeoFire(geoFireRef);
const geoQuery = geoFire.query({ center: [1, 2], radius: 1000 });

const timer = setTimeout(() => {
  console.error('set() did not settle while a query was active');
  process.exit(1);
}, SETTLE_TIMEOUT_MS);

await geoFire.set('loc1', [1, 2]);
clearTimeout(timer);

const location = await geoFire.get('loc1');
geoQuery.cancel();
await remove(geoFireRef);

console.log(JSON.stringify(location));
process.exit(0);
