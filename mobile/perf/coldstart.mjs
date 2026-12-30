// Measures cold start 10 times. Chrome is a stand-in until you have the app's APK.
import { execFileSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const pkg = process.env.APP_PACKAGE ?? 'com.android.chrome';
const activity = process.env.APP_ACTIVITY ?? 'com.google.android.apps.chrome.Main';
const adb = (...args) => execFileSync('adb', args, { encoding: 'utf8' });

const times = [];
const rows = ['run,total_ms,launch_state'];
for (let run = 1; run <= 10; run++) {
  adb('shell', 'am', 'force-stop', pkg); // makes the next start a cold one
  const out = adb('shell', 'am', 'start', '-W', '-n', `${pkg}/${activity}`);
  const total = Number(out.match(/TotalTime:\s*(\d+)/)?.[1]);
  if (!total) throw new Error(`No TotalTime in output:\n${out}`);
  const state = out.match(/LaunchState:\s*(\w+)/)?.[1] ?? 'unknown';
  times.push(total);
  rows.push(`${run},${total},${state}`);
  console.log(`Run ${run}: ${total} ms (${state})`);
}

const sorted = [...times].sort((a, b) => a - b);
console.log(`Median: ${(sorted[4] + sorted[5]) / 2} ms, slowest: ${sorted[9]} ms`);
writeFileSync(new URL('./results.csv', import.meta.url), rows.join('\n') + '\n');
