<?php

namespace Tests\Feature;

use Carbon\Carbon;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    use RefreshDatabase;

    /**
     * A basic test example.
     */
    public function test_the_application_returns_a_successful_response(): void
    {
        $this->travelTo(Carbon::parse('2025-11-30 17:30:00', 'UTC'));

        $this->get('/')->assertOk()->assertInertia(fn (Assert $page) => $page
            ->where('finance_highlight.bulan', 'Desember 2025'));
    }
}
