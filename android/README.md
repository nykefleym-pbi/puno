# The Android app of Punô

It opens https://puno-iponchallenge.vercel.app as an app (a Trusted Web Activity), so a change to the website shows in the app too, with no new upload. There is no code here, only settings: the web address, the name, the icon, the opening screen and the package name `com.nykefleym.puno`, which can't change once Google Play has it.

## A new file for Google Play

Needed only when something in this folder changes, or once a year when Google Play raises the lowest Android version it takes (`targetSdk` and `compileSdk` in `app/build.gradle`).

1. Make `versionCode` one higher in `app/build.gradle`.
2. Push. The "Android app" workflow builds the bundle, uses the app on a cloud phone, and leaves both on the branch `android-gawa`: `puno-unsigned.aab`, and a picture of every step in `subok/`.
3. Sign the bundle with the upload key, outside this repository:

       openssl pkcs12 -export -in puno-upload-key.pem -name puno -out upload.p12
       jarsigner -keystore upload.p12 -signedjar puno.aab puno-unsigned.aab puno

The upload key never goes in this repository. If it is lost, Play Console can take a new one: Play app signing, then "Request upload key reset".

## Why there is no browser bar

`public/.well-known/assetlinks.json` tells Android that the app and the website have the same owner. It lists the fingerprints of the keys that sign the app: the upload key, and the keys Google Play signs with, which Play Console shows after the first upload. Without Google's, the app from Google Play still works, but with a bar on top.
