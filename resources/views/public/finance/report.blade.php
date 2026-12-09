<!doctype html>
<html lang="id">
<head>
    <meta charset="utf-8">
    <title>Laporan Keuangan - {{ $periode }}</title>
    <style>
        body { font-family: DejaVu Sans, sans-serif; color: #1f2937; font-size: 10pt; }
        h1 { color: #0d5c3e; font-size: 18pt; margin-bottom: 4pt; }
        p { margin: 4pt 0; }
        table { width: 100%; border-collapse: collapse; margin-top: 16pt; }
        th, td { padding: 6pt; border-bottom: 1px solid #d1d5db; text-align: left; }
        th { background: #edf5f0; }
        tr { page-break-inside: avoid; }
        .amount { text-align: right; white-space: nowrap; }
    </style>
</head>
<body>
    @php
        $rupiah = fn ($amount) => 'Rp '.number_format($amount, 2, ',', '.');
    @endphp
    <h1>Laporan Keuangan</h1>
    <p>{{ $masjid }} · {{ $periode }}</p>
    <p>Dicetak {{ $generated_at }}</p>

    <table aria-label="Ringkasan keuangan">
        <thead>
            <tr>
                @if ($saldo_bulan_lalu !== null)<th>Saldo Bulan Lalu</th>@endif
                <th>Total Pemasukan</th><th>Total Pengeluaran</th><th>Total Saldo</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                @if ($saldo_bulan_lalu !== null)<td>{{ $rupiah($saldo_bulan_lalu) }}</td>@endif
                <td>{{ $rupiah($pemasukan) }}</td><td>{{ $rupiah($pengeluaran) }}</td><td>{{ $rupiah($total_saldo) }}</td>
            </tr>
        </tbody>
    </table>

    <table aria-label="Transaksi publik">
        <thead><tr><th>Tanggal</th><th>No. Transaksi</th><th>Kategori</th><th>Jenis</th><th class="amount">Jumlah</th></tr></thead>
        <tbody>
            @forelse ($transactions as $transaction)
                <tr>
                    <td>{{ $transaction->tanggal->locale('id')->translatedFormat('d M Y') }}</td>
                    <td>{{ $transaction->no_transaksi }}</td>
                    <td>{{ $transaction->category?->nama ?? 'Lainnya' }}</td>
                    <td>{{ ucfirst($transaction->jenis) }}</td>
                    <td class="amount">{{ $rupiah($transaction->jumlah) }}</td>
                </tr>
            @empty
                <tr><td colspan="5">Belum ada transaksi publik pada periode ini.</td></tr>
            @endforelse
        </tbody>
    </table>
</body>
</html>
