#!/bin/sh
set -eu

cd "$(dirname "$0")/.."
php_bin=${PHP_BIN:-php}

if [ ! -s public/build/manifest.json ]; then
    echo 'Missing Vite manifest. Deploy a Git revision containing the npm run build:plesk output.' >&2
    exit 1
fi

# Check the complete build before running any deployment maintenance.
"$php_bin" -r '
$manifest = json_decode(file_get_contents("public/build/manifest.json"), true, 512, JSON_THROW_ON_ERROR);
if (empty($manifest["resources/js/app.js"]["file"])) {
    fwrite(STDERR, "Missing application entry in the Vite manifest.\n");
    exit(1);
}
$missing = [];
foreach ($manifest as $entry) {
    $files = array_merge([$entry["file"]], $entry["css"] ?? [], $entry["assets"] ?? []);
    foreach ($files as $file) {
        if (!is_readable("public/build/".$file)) {
            $missing[$file] = true;
        }
    }
}
if ($missing) {
    fwrite(STDERR, "Deploy the complete Plesk build. Missing files:\n".implode("\n", array_keys($missing))."\n");
    exit(1);
}
'

rm -f public/hot

if [ ! -e public/storage ]; then
    "$php_bin" artisan storage:link
    test -d public/storage
fi

"$php_bin" artisan config:clear
"$php_bin" artisan migrate --force
"$php_bin" artisan optimize

if ! "$php_bin" artisan sholat:sync; then
    echo 'Prayer schedule sync failed. Saved times were retained. Check the sync output and retry with php artisan sholat:sync.' >&2
fi
