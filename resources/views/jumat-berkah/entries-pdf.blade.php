<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <title>Catatan Jumat Berkah</title>
    <style>
        @page { margin: 30pt; }
        body { color: #1f2937; font: 10pt "DejaVu Sans", sans-serif; }
        h1 { margin: 0 0 4pt; font-size: 20pt; }
        p { margin: 0 0 16pt; }
        table { border-collapse: collapse; table-layout: fixed; width: 100%; }
        thead { display: table-header-group; }
        th, td { border: 1px solid #d1d5db; padding: 7pt; text-align: left; vertical-align: top; overflow-wrap: break-word; }
        th { background: #0d5c3e; color: #fff; }
        tbody tr:nth-child(even) { background: #f3f4f6; }
    </style>
</head>
<body>
    <h1>Catatan Jumat Berkah</h1>
    <p>Jumat, {{ $weekLabel }}</p>
    <table>
        <thead>
            <tr>
                @foreach ($columns as $column)
                    <th scope="col">{{ $column }}</th>
                @endforeach
            </tr>
        </thead>
        <tbody>
            @forelse ($entries as $entry)
                <tr>
                    @foreach ($entry['cells'] as $cell)
                        <td>{{ $cell ?? '–' }}</td>
                    @endforeach
                </tr>
            @empty
                <tr><td colspan="{{ count($columns) }}">Belum ada catatan untuk minggu ini.</td></tr>
            @endforelse
        </tbody>
    </table>
</body>
</html>
