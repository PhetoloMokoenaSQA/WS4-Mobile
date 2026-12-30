# WS4 Mobile

## Run it
1. Install Node.js, Java (JDK) and Android Studio. Set ANDROID_HOME.
2. Start an emulator (mid-range phone, Google APIs image).
3. Start Juice Shop: `docker run -p 3000:3000 bkimminich/juice-shop`
4. `cd mobile`, then `npm install`, then `npm test`
5. Cold start timing: `npm run coldstart` (results in perf/results.csv)

## Still to do
- Run the tests and fix any selectors that do not match your Juice Shop version
- Commit package-lock.json after the first install
- Profile CPU and memory in Android Studio
- Compare results with NFR-08
- iOS needs a Mac with Xcode (not included)
- Write up what it took to get CI working, and your device matrix trade-offs
