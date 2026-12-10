<p align="center"><a href="https://laravel.com" target="_blank"><img src="https://raw.githubusercontent.com/laravel/art/master/logo-lockup/5%20SVG/2%20CMYK/1%20Full%20Color/laravel-logolockup-cmyk-red.svg" width="400" alt="Laravel Logo"></a></p>

<p align="center">
<a href="https://github.com/laravel/framework/actions"><img src="https://github.com/laravel/framework/workflows/tests/badge.svg" alt="Build Status"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/dt/laravel/framework" alt="Total Downloads"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/v/laravel/framework" alt="Latest Stable Version"></a>
<a href="https://packagist.org/packages/laravel/framework"><img src="https://img.shields.io/packagist/l/laravel/framework" alt="License"></a>
</p>

## Deploy Baitul Hikmah from GitHub to Plesk

Plesk serves the compiled Vue assets committed under `public/build`. Node 16.20.2 on Plesk can stay as-is. Build assets on a workstation with Node 22.12 or newer in the Node 22 release line and PHP 8.3 or 8.4.

### Prepare each release

From the repository root, with the application's Composer dependencies installed:

```sh
composer install
npm ci --include=dev
VITE_APP_NAME="Baitul Hikmah" npm run build:plesk
git add -A public/build
```

Commit the source changes and all changes under `public/build` together, including removed hashed files, then push to the GitHub branch configured in Plesk. Composer is needed before the build because the frontend imports Ziggy from `vendor`. Build with the production display name if it differs from the example.

### Configure Plesk once

1. Connect the GitHub repository in Laravel Toolkit and select the deployment branch. Set the domain document root to the application's `public` directory and select PHP 8.3 or 8.4.
2. Set up the server-side `.env` with `APP_ENV=production`, `APP_DEBUG=false`, the HTTPS `APP_URL`, database credentials, and `INERTIA_SSR_ENABLED=false`. Keep the existing `APP_KEY` when updating an installation. For a fresh installation, generate the key once after Composer installs the dependencies and before running the deployment script. Give the site user write access to `storage` and `bootstrap/cache`.
3. In **Laravel → Deployment**, keep **Install composer.json dependencies** enabled, turn **Install package.json dependencies** off, and turn **Run deployment script** on. In **Edit script**, paste the following. On Plesk for Linux, editing the script requires SSH access for the domain.

   ```sh
   PHP_BIN=/opt/plesk/php/8.3/bin/php sh deploy/plesk.sh
   ```

   For PHP 8.4, use the corresponding `8.4` path. If the domain shell uses a different path, set `PHP_BIN` to its PHP CLI executable or omit it if `php -v` already shows the domain's PHP version. The script runs from the application directory, clears stale config, applies pending migrations and rebuilds Laravel's caches.

4. Keep **Manual** selected for the first deployment. Back up an existing production database before applying pending migrations. Click **Deploy**, then confirm the homepage, login page, and a public upload load over HTTPS. For push-to-deploy, add the webhook URL from the Plesk Deployment tab to GitHub for **push events**, then switch Plesk to **Automatic**.

[Plesk Laravel Toolkit documentation](https://docs.plesk.com/en-US/obsidian/administrator-guide/website-management/laravel-toolkit.80010/)

## Account sessions and password recovery

Sessions expire after seven days without a request to the app. Use a persistent session driver such as the default `database` in production. The deployment script refreshes Laravel's configuration cache.

Forgot Password sends an account-recovery notice to `admin@baitulhikmahkebonsari.com`. Configure the production `.env` with `MAIL_MAILER=smtp`, the mailbox provider's SMTP settings, and an authorized `MAIL_FROM_ADDRESS`. The default `log` mailer writes notices to the app log. An authorized administrator verifies the request before helping the user reset their password.

## About Laravel

Laravel is a web application framework with expressive, elegant syntax. We believe development must be an enjoyable and creative experience to be truly fulfilling. Laravel takes the pain out of development by easing common tasks used in many web projects, such as:

- [Simple, fast routing engine](https://laravel.com/docs/routing).
- [Powerful dependency injection container](https://laravel.com/docs/container).
- Multiple back-ends for [session](https://laravel.com/docs/session) and [cache](https://laravel.com/docs/cache) storage.
- Expressive, intuitive [database ORM](https://laravel.com/docs/eloquent).
- Database agnostic [schema migrations](https://laravel.com/docs/migrations).
- [Robust background job processing](https://laravel.com/docs/queues).
- [Real-time event broadcasting](https://laravel.com/docs/broadcasting).

Laravel is accessible, powerful, and provides tools required for large, robust applications.

## Learning Laravel

Laravel has the most extensive and thorough [documentation](https://laravel.com/docs) and video tutorial library of all modern web application frameworks, making it a breeze to get started with the framework.

In addition, [Laracasts](https://laracasts.com) contains thousands of video tutorials on a range of topics including Laravel, modern PHP, unit testing, and JavaScript. Boost your skills by digging into our comprehensive video library.

You can also watch bite-sized lessons with real-world projects on [Laravel Learn](https://laravel.com/learn), where you will be guided through building a Laravel application from scratch while learning PHP fundamentals.

## Agentic Development

Laravel's predictable structure and conventions make it ideal for AI coding agents like Claude Code, Cursor, and GitHub Copilot. Install [Laravel Boost](https://laravel.com/docs/ai) to supercharge your AI workflow:

```bash
composer require laravel/boost --dev

php artisan boost:install
```

Boost provides your agent 15+ tools and skills that help agents build Laravel applications while following best practices.

## Contributing

Thank you for considering contributing to the Laravel framework! The contribution guide can be found in the [Laravel documentation](https://laravel.com/docs/contributions).

## Code of Conduct

In order to ensure that the Laravel community is welcoming to all, please review and abide by the [Code of Conduct](https://laravel.com/docs/contributions#code-of-conduct).

## Security Vulnerabilities

If you discover a security vulnerability within Laravel, please send an e-mail to Taylor Otwell via [taylor@laravel.com](mailto:taylor@laravel.com). All security vulnerabilities will be promptly addressed.

## License

The Laravel framework is open-sourced software licensed under the [MIT license](https://opensource.org/licenses/MIT).

## Jadwal Sholat Sidoarjo

The homepage shows today's times. Jadwal Sholat shows the saved calendar through the last day of next month in Asia/Jakarta.

- With no token, `php artisan sholat:sync` imports both monthly calendars from the [public AlAdhan API](https://aladhan.com/prayer-times-api). Times are calculated for Sidoarjo city coordinates using the Kemenag method (20).
- For official SIHAT data, [apply for access](https://sihat.kemenag.go.id/pengembang/ajukan) and set `SIHAT_API_TOKEN` and `SIHAT_REGION=3515` in the server environment. Refresh the Laravel config cache if used. SIHAT times take precedence over AlAdhan times.
- The Plesk deployment script imports the schedule after migrations. For an existing installation with no saved times, run `php artisan sholat:sync` once using the site's configured PHP binary. Configure the server to run Laravel's `schedule:run` every minute. Synchronization runs daily at 01:00 WIB and keeps previously saved times during outages. Use `php artisan sholat:sync --refresh` to re-fetch the current coverage.

## Jumat Berkah

By default, Super Admin, Ketua, Wakil Ketua, and Bendahara can enter cash donations, expenses, and itemized food or drink donations. Reports use the Friday of the selected Jakarta calendar week. Cash balances carry forward across weeks. Public reports show cash totals and food and drink quantities by item and unit. Donor names and internal notes are visible in the dashboard. Use the Kelola Jumat Berkah permission in Roles & Permissions to change dashboard access.

## Galeri

The public gallery is available at `/galeri`. Uploading a photo publishes it immediately. The dashboard converts JPG, PNG, and static WebP uploads to WebP with a maximum edge of 1,920 pixels. The Plesk domain's PHP handler needs GD with JPEG, PNG, and WebP support. Enable EXIF to preserve the orientation of phone photos.

The deployment script applies the gallery migrations, which create the photo table and grant **Kelola Galeri** to Super Admin, Ketua, and Wakil Ketua. Use **Roles & Permissions** to assign it to other roles.

Use **Tambah video** to embed a public YouTube video or Short, Instagram Reel or video post, TikTok video, or Facebook video or Reel. Paste the direct video URL. When TikTok or Facebook provides a shortened share link, open it first and copy the full video address. The public gallery includes a link to the original video for cases where the platform blocks playback in an embedded player. Rolling back the video migration removes video entries.
