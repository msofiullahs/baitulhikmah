<?php

namespace Tests\Feature;

use App\Models\Article;
use App\Models\ArticleCategory;
use App\Models\JumahSchedule;
use App\Models\Khatib;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Schema;
use Illuminate\Support\Facades\Storage;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ArticleAndFridayTest extends TestCase
{
    use RefreshDatabase;

    public function test_partial_article_migration_can_resume_without_losing_data(): void
    {
        $category = ArticleCategory::create(['name' => 'Kitab']);
        Schema::drop('articles');
        Schema::table('article_categories', fn (Blueprint $table) => $table->dropUnique(['name']));
        Schema::dropColumns('jumah_schedules', 'image');
        $this->get('/')->assertOk();

        $migration = require database_path('migrations/2026_12_31_000001_create_articles.php');
        $migration->up();
        $article = Article::create(['category_id' => $category->id, 'title' => 'Pengantar']);
        $migration->up();

        $this->assertTrue(Schema::hasColumn('jumah_schedules', 'image'));
        $this->assertTrue(Schema::hasIndex('article_categories', ['name'], 'unique'));
        $this->assertModelExists($category);
        $this->assertModelExists($article);
    }

    public function test_articles_require_permission_and_publish_downloadable_files(): void
    {
        Storage::fake('local');
        $user = User::factory()->create();
        $this->actingAs($user)->get('/admin/artikel')->assertForbidden();
        $user->givePermissionTo('manage-articles');
        $this->get('/admin/artikel')->assertOk();
        $this->post('/admin/kategori-artikel', ['name' => 'Kitab'])->assertSessionHasNoErrors();
        $category = ArticleCategory::firstOrFail();
        $data = [
            'category_id' => $category->id,
            'title' => "Kitab Diba'",
            'body' => '<p>Pengantar</p>',
            'sections' => [['title' => 'Pembukaan', 'body' => '<p>بسم الله</p>']],
        ];
        $this->post('/admin/artikel', $data + ['uploads' => [UploadedFile::fake()->create('kitab.pdf', 20, 'application/pdf')]])->assertSessionHasNoErrors();
        $article = Article::firstOrFail();
        $file = $article->files[0];
        $this->delete('/admin/kategori-artikel/'.$category->id)->assertSessionHasErrors('name');
        auth('web')->logout();
        auth()->forgetGuards();
        $this->get('/artikel?category='.$category->id)->assertInertia(fn (Assert $page) => $page->has('articles.data', 1)->where('articleCategories.0.name', 'Kitab'));
        $this->get('/artikel/'.$article->id)->assertInertia(fn (Assert $page) => $page->where('article.sections.0.body', '<p>بسم الله</p>')->missing('article.files'));
        $url = route('public.articles.download', [$article, $file['id']]);
        $this->get($url)->assertDownload('kitab.pdf');
        $this->actingAs($user)->post('/admin/artikel/'.$article->id, $data + ['remove' => [$file['id']]])->assertSessionHasNoErrors();
        Storage::disk('local')->assertMissing($file['path']);
        $this->get($url)->assertNotFound();
    }

    public function test_friday_thumbnail_can_be_added_and_replaced(): void
    {
        Storage::fake('public');
        $khatib = Khatib::create(['nama' => 'Ahmad', 'tipe' => 'internal']);
        $data = ['tanggal_jumat' => now()->next('Friday')->toDateString(), 'khatib_id' => $khatib->id];
        $this->actingAs(User::factory()->create())->post('/admin/jumah/schedule', $data + ['image' => UploadedFile::fake()->image('first.jpg')])->assertSessionHasNoErrors();
        $schedule = JumahSchedule::firstOrFail();
        $this->get('/jumat')->assertInertia(fn (Assert $page) => $page->where('schedules.0.image', $schedule->image));
        $this->post('/admin/jumah/schedule/'.$schedule->id, $data + ['image' => UploadedFile::fake()->image('second.jpg')])->assertSessionHasNoErrors();
        Storage::disk('public')->assertMissing($schedule->image);
        Storage::disk('public')->assertExists($schedule->fresh()->image);
    }
}
