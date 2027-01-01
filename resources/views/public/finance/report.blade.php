<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<style>
@page { margin: 141pt 30pt 35pt; }
body { margin:0; font:10pt Helvetica,sans-serif; color:#374151 }
header {position:fixed; top:-124pt; left:0; right:0; text-align:center}
.logo {position:absolute; top:0; height:46pt}
.mosque {font-size:15pt; font-weight:bold; color:#004331; padding-bottom:9pt}
h1 {margin:0; font-size:17pt; color:#0d5c3e}
table {width:100%; border-collapse:collapse; table-layout:fixed}
header table {margin-top:10pt; border-collapse:separate; border-spacing:5pt 0}
header td {border:1pt solid #e5e7eb; border-radius:7pt; padding:7pt; color:#687385; font-size:9pt}
strong {display:block; margin-top:4pt; font-size:14pt}
footer {position:fixed; bottom:-22pt; left:0; right:0; text-align:center; color:#64748b; font-size:9pt}
footer:before {content:counter(page) " - "}
th {background:#f7f9fb; text-align:left; font-size:9pt; color:#4b5563}
th,main td {padding:8pt; word-wrap:break-word}
main td {border-bottom:0.6pt solid #dce1e7}
.amount {text-align:right; font-weight:bold}
span {padding:3pt 6pt; border-radius:10pt; font-size:9pt; font-weight:bold}
</style>
</head>
<body>
@php
    $rp = fn($value) => 'Rp '.number_format($value,0,',','.');
    $cards = [
        [$opening_label,$saldo_bulan_lalu,'#374151'],
        ['Total Pemasukan',$pemasukan,'#0d5c3e'],
        ['Total Pengeluaran',$pengeluaran,'#c9a363'],
        ['Total Saldo',$total_saldo,'#374151'],
    ];
@endphp
<header>
<img class="logo" style="left:5pt" src="{{ public_path('assets/mbh-original.png') }}" alt="">
<img class="logo" style="right:5pt" src="{{ public_path('assets/mbh-original.png') }}" alt="">
<h1>Laporan Keuangan {{ $periode }}</h1>
<div class="mosque">Masjid Baitul Hikmah</div>
<table><tr>
@foreach($cards as [$label,$value,$color])
<td style="border-left:3pt solid {{ $color }}">{{ $label }}<strong style="color:{{ $color }}">{{ is_null($value) ? '-' : $rp($value) }}</strong></td>
@endforeach
</tr></table>
</header>
<footer>https://baitulhikmahkebonsari.com/</footer>
<main>
<table>
<thead><tr><th style="width:12%">TANGGAL</th><th style="width:25%">KATEGORI</th><th>KETERANGAN</th><th class="amount" style="width:19%">JUMLAH</th></tr></thead>
<tbody>
@forelse($transactions as $row)
@php
    $income = $row->jenis === 'pemasukan';
    $color = $row->category?->warna;
    if (!preg_match('/^#[0-9a-f]{6}$/i',$color ?? '')) $color='#64748b';
    $tint = '#';
    foreach(str_split(substr($color,1),2) as $channel) $tint .= sprintf('%02x',round(225+hexdec($channel)*30/255));
@endphp
<tr>
<td>{{ $row->tanggal->locale('id')->translatedFormat('d M Y') }}</td>
<td><span style="background:{{ $tint }};color:{{ $color }}">{{ $row->category?->nama ?? '-' }}</span></td>
<td>{{ $row->keterangan }}</td>
<td class="amount" style="color:{{ $income ? '#0d5c3e' : '#c9a363' }}">{{ $income ? '+' : '-' }} {{ $rp($row->jumlah) }}</td>
</tr>
@empty
<tr><td colspan="4">Belum ada transaksi pada periode ini.</td></tr>
@endforelse
</tbody>
</table>
</main>
</body></html>
