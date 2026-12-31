<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\ArticleCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class ArticleController extends Controller
{
    public function index()
    {
        return Inertia::render('Articles', [
            'articles' => Article::latest('id')->paginate(15),
            'categories' => ArticleCategory::orderBy('name')->get(),
        ]);
    }

    public function browse(Request $request)
    {
        $category = $request->filled('category') ? ArticleCategory::findOrFail($request->integer('category')) : null;

        return Inertia::render('Public/Articles', [
            'category' => $category,
            'articles' => Article::when($category, fn ($query) => $query->where('category_id', $category->id))
                ->latest('id')->paginate(15, ['id', 'title', 'category_id', 'created_at'])->withQueryString(),
        ]);
    }

    public function show(Article $article)
    {
        return Inertia::render('Public/Articles', ['article' => $article, 'category' => ArticleCategory::findOrFail($article->category_id)]);
    }

    public function download(Article $article, string $file)
    {
        $attachment = collect($article->files)->firstWhere('id', $file);
        abort_unless($attachment && Storage::disk('local')->exists($attachment['path']), 404);

        return Storage::disk('local')->download($attachment['path'], $attachment['name'], ['X-Content-Type-Options' => 'nosniff']);
    }

    public function category(Request $request, ?ArticleCategory $category = null)
    {
        $category ??= new ArticleCategory;
        $category->fill($request->validate(['name' => ['required', 'string', 'max:100', Rule::unique('article_categories')->ignore($category)]]))->save();

        return back();
    }

    public function removeCategory(ArticleCategory $category)
    {
        if (Article::where('category_id', $category->id)->exists()) {
            return back()->withErrors(['name' => 'Pindahkan artikel ke kategori lain terlebih dahulu.']);
        }
        $category->delete();

        return back();
    }

    public function save(Request $request, ?Article $article = null)
    {
        $article ??= new Article;
        $data = $request->validate([
            'category_id' => 'required|integer|exists:article_categories,id',
            'title' => 'required|string|max:255',
            'body' => 'nullable|string|max:500000',
            'sections' => 'nullable|array|max:100',
            'sections.*' => 'array:title,body',
            'sections.*.title' => 'required|string|max:255',
            'sections.*.body' => 'required|string|max:100000',
            'uploads' => 'nullable|array|max:10',
            'uploads.*' => 'file|mimes:pdf,doc,docx,xls,xlsx,ppt,pptx,txt,jpg,jpeg,png,webp,mp3,zip|max:20480',
            'remove' => 'nullable|array',
            'remove.*' => 'uuid',
        ]);
        [$removed,$kept] = collect($article->files)->partition(fn ($f) => in_array($f['id'], $data['remove'] ?? [], true));
        if (! $kept->count() && empty($data['uploads']) && empty($data['sections']) && ! trim(strip_tags($data['body'] ?? ''))) {
            return back()->withErrors(['body' => 'Isi artikel, tambahkan bagian, atau unggah lampiran.']);
        }
        $disk = Storage::disk('local');
        $new = [];
        try {
            foreach ($data['uploads'] ?? [] as $upload) {
                $path = $upload->store('articles', 'local');
                throw_unless($path, \RuntimeException::class, 'Gagal menyimpan lampiran.');
                $new[] = ['id' => (string) Str::uuid(), 'name' => $upload->getClientOriginalName(), 'path' => $path];
            }
            $article->fill($request->only('category_id', 'title', 'body'));
            $article->sections = $data['sections'] ?? [];
            $article->files = $kept->values()->concat($new)->all();
            $article->saveOrFail();
        } catch (\Throwable $e) {
            $disk->delete(array_column($new, 'path'));
            throw $e;
        }
        $disk->delete($removed->pluck('path')->all());

        return to_route('articles.index')->with('success', 'Artikel berhasil disimpan.');
    }

    public function destroy(Article $article)
    {
        $article->delete();
        Storage::disk('local')->delete(array_column($article->files ?? [], 'path'));

        return back();
    }
}
