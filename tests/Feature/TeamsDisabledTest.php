<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\Route;
use Laravel\Jetstream\Features;
use Tests\TestCase;

class TeamsDisabledTest extends TestCase
{
    public function test_jetstream_teams_and_their_routes_are_disabled(): void
    {
        $this->assertFalse(Features::hasTeamFeatures());
        $this->assertFalse(Route::has('teams.create'));
        $this->assertFalse(Route::has('teams.store'));
        $this->assertFalse(Route::has('current-team.update'));
    }
}
