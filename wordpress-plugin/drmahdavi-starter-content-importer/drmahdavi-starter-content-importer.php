<?php
/**
 * Plugin Name: Dr. Mahdavi Starter Content Importer
 * Description: One-click, idempotent starter content and media importer for the Dr. Mahdavi headless WordPress site.
 * Version: 1.1.0
 * Requires at least: 6.4
 * Requires PHP: 8.1
 */

if (!defined('ABSPATH')) { exit; }

final class DrMahdavi_Starter_Content_Importer {
    private const VERSION = '1.1.0';
    private const META_KEY = 'dm_starter_key';
    private const LANGS = ['en', 'fa', 'ar'];

    public static function boot(): void {
        add_action('admin_menu', [self::class, 'admin_menu']);
        add_action('admin_post_dm_import_starter_content', [self::class, 'handle_import']);
    }

    public static function admin_menu(): void {
        add_management_page(
            'Dr. Mahdavi Starter Content',
            'Dr. Mahdavi Starter Content',
            'manage_options',
            'dm-starter-content',
            [self::class, 'render_page']
        );
    }

    public static function render_page(): void {
        if (!current_user_can('manage_options')) { return; }
        $core_ready = post_type_exists('service') && taxonomy_exists('content_language');
        $result = get_transient('dm_starter_import_result_' . get_current_user_id());
        if ($result) { delete_transient('dm_starter_import_result_' . get_current_user_id()); }
        ?>
        <div class="wrap">
            <h1>Dr. Mahdavi — Starter Content</h1>
            <p>This imports multilingual starter Services, FAQs, Site Pages, education posts, a clearly marked demo doctor profile,  s, demo before/after cases, and illustrative media into the Media Library.</p>
            <p><strong>Demo content:</strong> synthetic reviews and before/after cases are explicitly labelled as demo/illustrative. They are presentation placeholders only and must be replaced with verified, consented material before public launch. No professional credentials are invented.</p>
            <p>Running the importer again updates only content previously managed by this importer. Human-created content is not overwritten. Known “Test content from WordPress” service entries are moved to Trash before import and remain recoverable.</p>
            <?php if (!$core_ready): ?>
                <div class="notice notice-error"><p>Activate <strong>Dr. Mahdavi Headless Core</strong> first.</p></div>
            <?php endif; ?>
            <?php if (is_array($result)): ?>
                <div class="notice notice-success"><p><?php echo esc_html(sprintf('Import complete: %d created, %d updated, %d test entries moved to Trash, %d media assets ready, %d empty contact settings filled with demo placeholders.', $result['created'], $result['updated'], $result['trashed'], $result['media'], $result['settings'])); ?></p></div>
            <?php endif; ?>
            <?php if ($core_ready): ?>
                <form method="post" action="<?php echo esc_url(admin_url('admin-post.php')); ?>">
                    <input type="hidden" name="action" value="dm_import_starter_content" />
                    <?php wp_nonce_field('dm_import_starter_content'); ?>
                    <?php submit_button('Import / Update Starter Content'); ?>
                </form>
            <?php endif; ?>
            <hr />
            <h2>After import</h2>
            <ol>
                <li>Open Services, FAQs, Posts and Site Pages and review the imported content.</li>
                <li>Replace the demo doctor profile with the verified biography and approved portrait.</li>
                <li>Complete Settings → General with the real phone, WhatsApp, email, address and opening hours.</li>
                <li>Replace the published Privacy, Cookie and Legal demo placeholders with reviewed production copy before public launch.</li>
                <li>Replace every item labelled Demo/Illustrative in Patient Reviews and Before &amp; After Cases with genuine, approved material before public launch.</li>
            </ol>
        </div>
        <?php
    }

    public static function handle_import(): void {
        if (!current_user_can('manage_options')) { wp_die('Not allowed.'); }
        check_admin_referer('dm_import_starter_content');
        if (!post_type_exists('service') || !taxonomy_exists('content_language')) {
            wp_die('Dr. Mahdavi Headless Core must be active before importing starter content.');
        }

        $data = self::load_data();
        if (is_wp_error($data)) { wp_die(esc_html($data->get_error_message())); }

        foreach (self::LANGS as $lang) {
            if (!term_exists($lang, 'content_language')) {
                wp_insert_term(strtoupper($lang), 'content_language', ['slug' => $lang]);
            }
        }

        $media = self::import_media();
        $stats = ['created' => 0, 'updated' => 0, 'drafts' => 0, 'trashed' => self::trash_known_test_services(), 'media' => count(array_filter($media)), 'settings' => self::prepare_demo_settings()];

        foreach ($data['services'] ?? [] as $item) {
            self::upsert_item('service', $item, $media, $stats);
        }
        foreach ($data['faqs'] ?? [] as $item) {
            self::upsert_item('faq', $item, $media, $stats);
        }
        foreach ($data['pages'] ?? [] as $item) {
            self::upsert_item('site_page', $item, $media, $stats);
        }
        foreach ($data['posts'] ?? [] as $item) {
            self::upsert_item('post', $item, $media, $stats);
        }
        foreach ($data['doctors'] ?? [] as $item) {
            self::upsert_item('doctor_profile', $item, $media, $stats);
        }
        foreach ($data['reviews'] ?? [] as $item) {
            self::upsert_item('patient_review', $item, $media, $stats);
        }
        foreach ($data['cases'] ?? [] as $item) {
            self::upsert_item('before_after_case', $item, $media, $stats);
        }

        set_transient('dm_starter_import_result_' . get_current_user_id(), $stats, MINUTE_IN_SECONDS);
        wp_safe_redirect(admin_url('tools.php?page=dm-starter-content'));
        exit;
    }

    private static function load_data() {
        $path = plugin_dir_path(__FILE__) . 'data/starter-content.json';
        if (!is_readable($path)) { return new WP_Error('missing_data', 'Starter content JSON is missing.'); }
        $decoded = json_decode((string) file_get_contents($path), true);
        if (!is_array($decoded) || json_last_error() !== JSON_ERROR_NONE) {
            return new WP_Error('invalid_data', 'Starter content JSON is invalid: ' . json_last_error_msg());
        }
        return $decoded;
    }

    private static function import_media(): array {
        $assets = [
            'room' => ['clinic-room-illustration.png', 'Illustrative clinical room'],
            'ent' => ['ent-consultation-illustration.png', 'Illustrative ENT consultation'],
            'rhino_profile_before' => ['demo-rhinoplasty-profile-before.jpg', 'Demo AI-generated rhinoplasty profile — before'],
            'rhino_profile_after' => ['demo-rhinoplasty-profile-after.jpg', 'Demo AI-generated rhinoplasty profile — after'],
            'rhino_three_quarter_before' => ['demo-rhinoplasty-three-quarter-before.jpg', 'Demo AI-generated rhinoplasty three-quarter — before'],
            'rhino_three_quarter_after' => ['demo-rhinoplasty-three-quarter-after.jpg', 'Demo AI-generated rhinoplasty three-quarter — after'],
            'ear_profile_before' => ['demo-ear-profile-before.jpg', 'Demo AI-generated ear profile — before'],
            'ear_profile_after' => ['demo-ear-profile-after.jpg', 'Demo AI-generated ear profile — after'],
        ];
        $ids = [];
        foreach ($assets as $key => [$filename, $alt]) {
            $existing = get_posts([
                'post_type' => 'attachment', 'post_status' => 'inherit', 'posts_per_page' => 1,
                'meta_key' => self::META_KEY, 'meta_value' => 'media:' . $key,
            ]);
            if ($existing) { $ids[$key] = $existing[0]->ID; continue; }

            $source = plugin_dir_path(__FILE__) . 'assets/' . $filename;
            if (!is_readable($source)) { $ids[$key] = 0; continue; }
            $upload = wp_upload_bits('dm-' . $filename, null, (string) file_get_contents($source));
            if (!empty($upload['error'])) { $ids[$key] = 0; continue; }

            $filetype = wp_check_filetype($upload['file']);
            $attachment_id = wp_insert_attachment([
                'post_mime_type' => $filetype['type'] ?: 'image/png',
                'post_title' => sanitize_text_field($alt),
                'post_content' => '', 'post_status' => 'inherit',
            ], $upload['file']);
            if (is_wp_error($attachment_id)) { $ids[$key] = 0; continue; }
            require_once ABSPATH . 'wp-admin/includes/image.php';
            wp_update_attachment_metadata($attachment_id, wp_generate_attachment_metadata($attachment_id, $upload['file']));
            update_post_meta($attachment_id, '_wp_attachment_image_alt', $alt);
            update_post_meta($attachment_id, self::META_KEY, 'media:' . $key);
            $ids[$key] = $attachment_id;
        }
        return $ids;
    }

    private static function upsert_item(string $post_type, array $item, array $media, array &$stats): void {
        $lang = sanitize_key((string) ($item['lang'] ?? ''));
        $key = sanitize_key((string) ($item['key'] ?? ''));
        if (!in_array($lang, self::LANGS, true) || !$key) { return; }
        $starter_key = $post_type . ':' . $lang . ':' . $key;
        $existing = get_posts([
            'post_type' => $post_type, 'post_status' => ['publish', 'draft', 'private'], 'posts_per_page' => 1,
            'meta_key' => self::META_KEY, 'meta_value' => $starter_key,
        ]);
        $requested_status = (string) ($item['status'] ?? 'publish');
        $status = in_array($requested_status, ['publish', 'draft'], true) ? $requested_status : 'publish';
        $postarr = [
            'post_type' => $post_type,
            'post_status' => $status,
            'post_title' => sanitize_text_field((string) ($item['title'] ?? '')),
            'post_excerpt' => sanitize_textarea_field((string) ($item['excerpt'] ?? '')),
            'post_content' => wp_kses_post((string) ($item['content'] ?? '')),
        ];

        if ($existing) {
            $postarr['ID'] = $existing[0]->ID;
            $post_id = wp_update_post($postarr, true);
            if (!is_wp_error($post_id)) { $stats['updated']++; }
        } else {
            $postarr['post_name'] = sanitize_title($key . '-' . $lang);
            $post_id = wp_insert_post($postarr, true);
            if (!is_wp_error($post_id)) { $stats['created']++; }
        }
        if (is_wp_error($post_id) || !$post_id) { return; }

        update_post_meta($post_id, self::META_KEY, $starter_key);
        wp_set_object_terms($post_id, $lang, 'content_language', false);
        if ($post_type === 'site_page') { update_post_meta($post_id, 'dm_page_key', $key); }
        if ($post_type === 'post' && !empty($item['reference'])) { update_post_meta($post_id, 'dm_reference_list', sanitize_textarea_field((string) $item['reference'])); }
        if (in_array($post_type, ['service', 'post', 'before_after_case'], true) && !empty($item['category'])) {
            wp_set_object_terms($post_id, sanitize_text_field((string) $item['category']), 'treatment_category', false);
        }
        if ($post_type === 'faq') {
            $faq_category = (string) ($item['category'] ?? ($lang === 'fa' ? 'عمومی' : ($lang === 'ar' ? 'عام' : 'General')));
            wp_set_object_terms($post_id, sanitize_text_field($faq_category), 'faq_category', false);
        }
        if (!empty($item['image']) && !empty($media[$item['image']])) { set_post_thumbnail($post_id, (int) $media[$item['image']]); }
        foreach (['summary', 'result_time', 'consent_status'] as $meta_key) {
            if (array_key_exists($meta_key, $item)) {
                update_post_meta($post_id, 'dm_' . $meta_key, sanitize_textarea_field((string) $item[$meta_key]));
            }
        }
        if (!empty($item['before_image']) && !empty($media[$item['before_image']])) {
            update_post_meta($post_id, 'dm_before_image_url', esc_url_raw((string) wp_get_attachment_url((int) $media[$item['before_image']])));
        }
        if (!empty($item['after_image']) && !empty($media[$item['after_image']])) {
            $after_id = (int) $media[$item['after_image']];
            update_post_meta($post_id, 'dm_after_image_url', esc_url_raw((string) wp_get_attachment_url($after_id)));
            if ($post_type === 'before_after_case') { set_post_thumbnail($post_id, $after_id); }
        }
        if ($status === 'draft') { $stats['drafts']++; }
    }

    private static function trash_known_test_services(): int {
        $posts = get_posts(['post_type' => 'service', 'post_status' => ['publish', 'draft'], 'posts_per_page' => 100]);
        $count = 0;
        foreach ($posts as $post) {
            if (get_post_meta($post->ID, self::META_KEY, true)) { continue; }
            $known_test = strtolower(trim($post->post_title)) === 'test'
                || str_contains(strtolower($post->post_content), 'test content from wordpress')
                || str_contains(strtolower($post->post_excerpt), 'test content from wordpress');
            if ($known_test && wp_trash_post($post->ID)) { $count++; }
        }
        return $count;
    }

    private static function prepare_demo_settings(): int {
        // These values are visibly non-production placeholders. Never overwrite
        // settings the practice has already entered.
        $demo = [
            'phone' => '+49 000 0000000',
            'whatsapp' => '+49 000 0000000',
            'email' => 'demo-contact@example.invalid',
            'address' => 'Demo address — Berlin — replace before launch',
            'hours' => 'Demo hours: Mon–Fri 09:00–17:00 — replace before launch',
        ];
        $count = 0;
        foreach ($demo as $key => $value) {
            if ((string) get_option('dm_' . $key, '') !== '') { continue; }
            update_option('dm_' . $key, $value);
            $count++;
        }
        return $count;
    }
}

DrMahdavi_Starter_Content_Importer::boot();
