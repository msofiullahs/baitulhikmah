<?php

namespace App\Support;

use App\Models\Setting;

class CashBalance
{
    private const KEY = 'cash_balance.current';

    public static function current(): array
    {
        return (array) json_decode(Setting::get(self::KEY, '{}'), true) + [
            'saldo_tunai' => null,
            'saldo_rekening' => null,
        ];
    }

    public static function save(array $amounts): void
    {
        Setting::set(self::KEY, $amounts, 'cash_balance');
    }
}
