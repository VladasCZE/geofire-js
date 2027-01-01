# GeoFire for JavaScript [![Actions Status][gh-actions-badge]][gh-actions]
GeoFire is an open-source library that allows you to store and query a set of keys based on their
geographic location. At its heart, GeoFire simply stores locations with string keys. Its main
benefit, however, is the possibility of retrieving only those keys within a given geographic
area - all in realtime.

GeoFire uses the [Firebase Realtime Database](https://firebase.google.com/docs/database/) for data
storage, allowing query results to be updated in realtime as they change. GeoFire *selectively loads
only the data near certain locations, keeping your applications light and responsive*, even with
extremely large datasets.

GeoFire is designed as a lightweight add-on to Firebase. To keep things simple, GeoFire stores data
in its own format and its own location within your Firebase Realtime Database. This allows your existing data
format and Security Rules to remain unchanged while still providing you with an easy solution for geo
queries.

If you're looking to use this library with **Cloud Firestore**, see the documentation on 
[implementing geoqueries on Firestore](https://firebase.google.com/docs/firestore/solutions/geoqueries).

A compatible GeoFire client is also available for [Objective-C](https://github.com/firebase/geofire-objc)
and [Java](https://github.com/firebase/geofire-java).

## Table of Contents

* [Add GeoFire to your project](#add-geofire-to-your-project)
* [Documentation](#documentation)
* [Examples](#examples)
* [Release Notes](https://github.com/VladasCZE/geofire-js/releases)
* [Migration Guides](#migration-guides)
* [Contributing](#contributing)

## Add GeoFire to your project

This package is not published on npm. The `geofire` package on npm is the original project, and its
newest version is `6.0.0`. To use this fork, build it from source and pack it into tarballs:

```bash
$ git clone https://github.com/VladasCZE/geofire-js.git
$ cd geofire-js
$ npm install                                  # installs the dependencies and builds both packages
$ npm pack --workspaces --pack-destination ..  # writes the two tarballs next to the clone
```

If you do not want to build the tarballs yourself, download them from the
[`v8.0.0` release](https://github.com/VladasCZE/geofire-js/releases/tag/v8.0.0) instead:

* [`geofire-8.0.0.tgz`](https://github.com/VladasCZE/geofire-js/releases/download/v8.0.0/geofire-8.0.0.tgz)
* [`geofire-common-8.0.0.tgz`](https://github.com/VladasCZE/geofire-js/releases/download/v8.0.0/geofire-common-8.0.0.tgz)

Do not pass these links to `npm install`. npm 12 blocks installs from a URL by default and stops
with an `EALLOWREMOTE` error.

Then install both tarballs in your own project, along with the Firebase peer dependency:

```bash
$ npm install path/to/geofire-common-8.0.0.tgz path/to/geofire-8.0.0.tgz firebase --save
```

Install both tarballs in the same command. `geofire` depends on `geofire-common` `8.0.0`, which is
not on npm either. `geofire` requires `firebase` `13.5.1` exactly, and npm selects that version.

Commit the tarballs with your project, because `package.json` refers to them by file path.

### HTML

Alternatively, you can load GeoFire in the browser as an ES module. To do so download
`geofire-8.0.0.js` from the [releases page of this GitHub repository](https://github.com/VladasCZE/geofire-js/releases).
Then, deploy it to Hosting in your Firebase project. An import map tells the browser where to find
GeoFire and the `firebase/database` module that GeoFire imports:

```html
<!-- GeoFire and Firebase (TODO: substitute in your own project id) -->
<script type="importmap">
  {
    "imports": {
      "firebase/app": "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js",
      "firebase/database": "https://www.gstatic.com/firebasejs/13.5.1/firebase-database.js",
      "geofire": "https://my-firebase-project.web.app/geofire-8.0.0.js"
    }
  }
</script>

<script type="module">
  import { initializeApp } from "firebase/app";
  import { getDatabase, ref } from "firebase/database";
  import { GeoFire } from "geofire";

  const app = initializeApp({ /* your Firebase config */ });
  const geoFire = new GeoFire(ref(getDatabase(app), "locations"));
</script>
```

Do not load GeoFire with a plain `<script src>` tag next to the Firebase compat scripts.
`geofire-8.0.0.js` is an ES module, so a plain script tag cannot load it. `geofire-8.0.0.min.js` is
a UMD build that expects the Firebase Modular SDK on a global `firebase.database`, and the compat
scripts define a different API there.


## Documentation

* [API Reference](docs/reference.md)

## Examples

You can find a full list of our demos and view the code for each of them in the
[examples directory](examples/) of this repository. The examples cover some of the common use
cases for GeoFire and explain how to protect your data using the
[Firebase Database Security Rules](https://firebase.google.com/docs/database/security/).

### Example Usage

Assume you are building an app to rate bars and you store all information for a bar, e.g. name,
business hours and price range, at `/bars/<bar-id>`. Later, you want to add the possibility for
users to search for bars in their vicinity. This is where GeoFire comes in. You can store the
location for each bar using GeoFire, using the bar IDs as GeoFire keys. GeoFire then allows you to
easily query which bar IDs (the keys) are nearby. To display any additional information about the
bars, you can load the information for each bar returned by the query at `/bars/<bar-id>`.

## Migration Guides

Using an older version of GeoFire and want to upgrade to the latest version? Check out our
[migration guides](docs/migration.md) to find out how!

## Contributing

If you'd like to contribute to GeoFire, please first read through our [contribution
guidelines](.github/CONTRIBUTING.md). Local setup instructions are available [here](.github/CONTRIBUTING.md#local-setup).

[gh-actions]: https://github.com/VladasCZE/geofire-js/actions
[gh-actions-badge]: https://github.com/VladasCZE/geofire-js/workflows/CI%20Tests/badge.svg

## Acknowledgments

This repository is a fork of the original Google [GeoFire for JavaScript](https://github.com/firebase/geofire-js) project.

## License

Licensed under [The MIT License](LICENSE).
