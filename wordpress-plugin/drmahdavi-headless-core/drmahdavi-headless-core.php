<?php
/**
 * Plugin Name: Dr. Mahdavi Headless Core
 * Description: WordPress content model and REST API for drmahdavi-ent.com.
 * Version: 2.0.1
 * Requires at least: 6.4
 * Requires PHP: 8.1
 */

if (!defined('ABSPATH')) { exit; }

final class DrMahdavi_Headless_Core {
    private const NS = 'drmahdavi/v1';
    private const LANGS = ['en', 'fa', 'ar'];
    private const CPTS = [
        'service' => 'Services',
        'before_after_case' => 'Before & After Cases',
        'faq' => 'FAQs',
        'doctor_profile' => 'Doctor Profiles',
        'patient_review' => 'Patient Reviews',
        'site_page' => 'Site Pages',
        'consultation_request' => 'Consultation Requests',
        'contact_message' => 'Contact Messages',
    ];
    private const META_FIELDS = [
        'summary', 'result_time', 'angle', 'consent_status', 'reviewer', 'last_reviewed',
        'reference_list', 'before_image_url', 'after_image_url', 'page_key'
    ];

    public static function boot(): void {
        add_action('init', [self::class, 'register_content']);
        add_action('rest_api_init', [self::class, 'register_rest']);
        add_action('add_meta_boxes', [self::class, 'meta_boxes']);
        add_action('save_post', [self::class, 'save_meta'], 10, 2);
        add_action('save_post', [self::class, 'notify_revalidate'], 50, 2);
        add_action('admin_init', [self::class, 'register_settings']);
    }

    public static function activate(): void {
        self::register_content();
        foreach (self::LANGS as $lang) {
            if (!term_exists($lang, 'content_language')) { wp_insert_term(strtoupper($lang), 'content_language', ['slug' => $lang]); }
        }
        flush_rewrite_rules();
    }

    public static function register_content(): void {
        foreach (self::CPTS as $type => $label) {
            $private = in_array($type, ['consultation_request', 'contact_message'], true);
            register_post_type($type, [
                'labels' => ['name' => $label, 'singular_name' => rtrim($label, 's')],
                'public' => !$private,
                'publicly_queryable' => false,
                'show_ui' => true,
                'show_in_rest' => true,
                'has_archive' => false,
                'supports' => ['title', 'editor', 'excerpt', 'thumbnail', 'custom-fields'],
                'menu_icon' => $private ? 'dashicons-email' : 'dashicons-heart',
            ]);
        }

        register_taxonomy('treatment_category', ['service', 'before_after_case', 'post'], [
            'label' => 'Treatment Categories', 'public' => true, 'show_in_rest' => true, 'hierarchical' => true,
        ]);
        register_taxonomy('faq_category', ['faq'], [
            'label' => 'FAQ Categories', 'public' => true, 'show_in_rest' => true, 'hierarchical' => true,
        ]);
        register_taxonomy('content_language', array_merge(array_keys(self::CPTS), ['post']), [
            'label' => 'Content Languages', 'public' => true, 'show_in_rest' => true, 'hierarchical' => false,
        ]);

        foreach (self::META_FIELDS as $key) {
            register_post_meta('', 'dm_' . $key, [
                'type' => 'string', 'single' => true, 'show_in_rest' => true,
                'sanitize_callback' => in_array($key, ['before_image_url', 'after_image_url'], true) ? 'esc_url_raw' : 'sanitize_textarea_field',
                'auth_callback' => fn() => current_user_can('edit_posts'),
            ]);
        }
    }

    public static function register_settings(): void {
        foreach (['phone', 'whatsapp', 'email', 'address', 'hours', 'frontend_url', 'revalidate_secret'] as $key) {
            register_setting('general', 'dm_' . $key, ['sanitize_callback' => $key === 'email' ? 'sanitize_email' : 'sanitize_text_field']);
            add_settings_field('dm_' . $key, 'Dr. Mahdavi — ' . ucwords(str_replace('_', ' ', $key)), function () use ($key) {
                $type = str_contains($key, 'secret') ? 'password' : ($key === 'email' ? 'email' : 'text');
                printf('<input type="%s" class="regular-text" name="dm_%s" value="%s" autocomplete="off" />', esc_attr($type), esc_attr($key), esc_attr((string) get_option('dm_' . $key, '')));
            }, 'general');
        }
    }

    public static function meta_boxes(): void {
        foreach (array_keys(self::CPTS) as $type) {
            if (in_array($type, ['consultation_request', 'contact_message'], true)) { continue; }
            add_meta_box('dm_content_meta', 'Headless content fields', [self::class, 'render_meta_box'], $type, 'normal', 'default');
        }
    }

    public static function render_meta_box(WP_Post $post): void {
        wp_nonce_field('dm_save_meta', 'dm_meta_nonce');
        echo '<p><strong>Publish only verified medical, credential and consent information.</strong></p>';
        echo '<p>For Site Pages, set Page Key to one of: <code>home</code>, <code>contact</code>, <code>privacy</code>, <code>cookie-policy</code>, <code>medical-disclaimer</code>, <code>legal</code>.</p>';
        foreach (self::META_FIELDS as $field) {
            $value = (string) get_post_meta($post->ID, 'dm_' . $field, true);
            printf('<p><label>%s<br><textarea name="dm_%s" class="widefat" rows="2">%s</textarea></label></p>', esc_html(ucwords(str_replace('_', ' ', $field))), esc_attr($field), esc_textarea($value));
        }
    }

    public static function save_meta(int $post_id, WP_Post $post): void {
        if (!isset($_POST['dm_meta_nonce']) || !wp_verify_nonce(sanitize_text_field(wp_unslash($_POST['dm_meta_nonce'])), 'dm_save_meta')) { return; }
        if (defined('DOING_AUTOSAVE') && DOING_AUTOSAVE) { return; }
        if (!current_user_can('edit_post', $post_id)) { return; }
        foreach (self::META_FIELDS as $field) {
            if (!isset($_POST['dm_' . $field])) { continue; }
            $raw = wp_unslash($_POST['dm_' . $field]);
            $value = in_array($field, ['before_image_url', 'after_image_url'], true) ? esc_url_raw($raw) : sanitize_textarea_field($raw);
            update_post_meta($post_id, 'dm_' . $field, $value);
        }
    }

    private static function language(WP_REST_Request $request): string {
        $lang = sanitize_key((string) $request->get_param('lang'));
        return in_array($lang, self::LANGS, true) ? $lang : 'en';
    }

    private static function taxonomy_values(int $post_id, string $taxonomy): array {
        $terms = wp_get_post_terms($post_id, $taxonomy);
        if (is_wp_error($terms)) { return []; }
        return array_values(array_map(fn($term) => (string) $term->name, $terms));
    }

    private static function post_payload(WP_Post $post): array {
        return [
            'id' => $post->ID,
            'slug' => $post->post_name,
            'title' => get_the_title($post),
            'content' => apply_filters('the_content', $post->post_content),
            'excerpt' => get_the_excerpt($post),
            'featuredImage' => get_the_post_thumbnail_url($post, 'large') ?: null,
            'summary' => (string) get_post_meta($post->ID, 'dm_summary', true),
            'resultTime' => (string) get_post_meta($post->ID, 'dm_result_time', true),
            'angle' => (string) get_post_meta($post->ID, 'dm_angle', true),
            'consentStatus' => (string) get_post_meta($post->ID, 'dm_consent_status', true),
            'reviewer' => (string) get_post_meta($post->ID, 'dm_reviewer', true),
            'lastReviewed' => (string) get_post_meta($post->ID, 'dm_last_reviewed', true),
            'referenceList' => (string) get_post_meta($post->ID, 'dm_reference_list', true),
            'beforeImage' => get_post_meta($post->ID, 'dm_before_image_url', true) ?: null,
            'afterImage' => get_post_meta($post->ID, 'dm_after_image_url', true) ?: null,
            'treatmentCategories' => self::taxonomy_values($post->ID, 'treatment_category'),
            'faqCategories' => self::taxonomy_values($post->ID, 'faq_category'),
        ];
    }

    private static function language_query(string $lang): array {
        return [['taxonomy' => 'content_language', 'field' => 'slug', 'terms' => $lang]];
    }

    private static function query_type(string $type, WP_REST_Request $request): array {
        $args = [
            'post_type' => $type,
            'post_status' => 'publish',
            'posts_per_page' => min(50, max(1, (int) ($request->get_param('per_page') ?: 20))),
            'tax_query' => self::language_query(self::language($request)),
        ];
        return array_map([self::class, 'post_payload'], get_posts($args));
    }

    public static function register_rest(): void {
        $public = fn() => true;
        foreach (['/services'=>'service','/cases'=>'before_after_case','/faqs'=>'faq','/reviews'=>'patient_review','/posts'=>'post'] as $route=>$type) {
            register_rest_route(self::NS, $route, ['methods'=>'GET','permission_callback'=>$public,'callback'=>fn(WP_REST_Request $r)=>rest_ensure_response(self::query_type($type,$r))]);
        }
        register_rest_route(self::NS, '/services/(?P<slug>[a-z0-9-]+)', ['methods'=>'GET','permission_callback'=>$public,'callback'=>[self::class,'service']]);
        register_rest_route(self::NS, '/cases/(?P<id>\d+)', ['methods'=>'GET','permission_callback'=>$public,'callback'=>[self::class,'case_item']]);
        register_rest_route(self::NS, '/posts/(?P<slug>[a-z0-9-]+)', ['methods'=>'GET','permission_callback'=>$public,'callback'=>[self::class,'post_item']]);
        register_rest_route(self::NS, '/doctor', ['methods'=>'GET','permission_callback'=>$public,'callback'=>[self::class,'doctor']]);
        register_rest_route(self::NS, '/pages/(?P<key>[a-z0-9-]+)', ['methods'=>'GET','permission_callback'=>$public,'callback'=>[self::class,'site_page']]);
        register_rest_route(self::NS, '/settings', ['methods'=>'GET','permission_callback'=>$public,'callback'=>[self::class,'settings']]);
        register_rest_route(self::NS, '/health', ['methods'=>'GET','permission_callback'=>$public,'callback'=>fn()=>rest_ensure_response(['status'=>'ok','version'=>'2.0.1'])]);
        register_rest_route(self::NS, '/consultations', ['methods'=>'POST','permission_callback'=>$public,'callback'=>[self::class,'consultation']]);
        register_rest_route(self::NS, '/messages', ['methods'=>'POST','permission_callback'=>$public,'callback'=>[self::class,'contact_message']]);
        register_rest_route(self::NS, '/seed', ['methods'=>'POST','permission_callback'=>fn()=>current_user_can('manage_options'),'callback'=>[self::class,'seed']]);
    }

    private static function by_slug(string $type, string $slug, WP_REST_Request $request) {
        $posts = get_posts(['post_type'=>$type,'name'=>$slug,'post_status'=>'publish','posts_per_page'=>1,'tax_query'=>self::language_query(self::language($request))]);
        return $posts ? rest_ensure_response(self::post_payload($posts[0])) : new WP_Error('not_found','Content not found',['status'=>404]);
    }
    public static function service(WP_REST_Request $request) { return self::by_slug('service', sanitize_title((string)$request['slug']), $request); }
    public static function post_item(WP_REST_Request $request) { return self::by_slug('post', sanitize_title((string)$request['slug']), $request); }
    public static function case_item(WP_REST_Request $request) {
        $post=get_post(absint($request['id'])); if(!$post||$post->post_type!=='before_after_case'||$post->post_status!=='publish'||!has_term(self::language($request),'content_language',$post)) return new WP_Error('not_found','Case not found',['status'=>404]);
        return rest_ensure_response(self::post_payload($post));
    }
    public static function doctor(WP_REST_Request $request) {
        $items=self::query_type('doctor_profile',$request);
        return $items
            ? rest_ensure_response($items[0])
            : new WP_Error('not_found','Doctor profile not found',['status'=>404]);
    }
    public static function site_page(WP_REST_Request $request) {
        $key=sanitize_key((string)$request['key']);
        $posts=get_posts(['post_type'=>'site_page','post_status'=>'publish','posts_per_page'=>1,'meta_key'=>'dm_page_key','meta_value'=>$key,'tax_query'=>self::language_query(self::language($request))]);
        return $posts?rest_ensure_response(self::post_payload($posts[0])):new WP_Error('not_found','Page content not found',['status'=>404]);
    }
    public static function settings() {
        return rest_ensure_response(['phone'=>(string)get_option('dm_phone',''),'whatsapp'=>(string)get_option('dm_whatsapp',''),'email'=>(string)get_option('dm_email',''),'address'=>(string)get_option('dm_address',''),'hours'=>(string)get_option('dm_hours','')]);
    }

    private static function rate_limit(string $scope) {
        $ip=sanitize_text_field($_SERVER['REMOTE_ADDR']??'unknown'); $key='dm_rate_'.$scope.'_'.md5($ip); $count=(int)get_transient($key);
        if($count>=5) return new WP_Error('rate_limited','Too many requests',['status'=>429]); set_transient($key,$count+1,MINUTE_IN_SECONDS); return true;
    }
    public static function consultation(WP_REST_Request $request) {
        $rate=self::rate_limit('consultation'); if(is_wp_error($rate)) return $rate; $data=$request->get_json_params();
        foreach(['fullName','phone','email','treatment','date','time','language','contactMethod','consent'] as $field) if(!isset($data[$field])||$data[$field]==='') return new WP_Error('invalid_request','Missing required field: '.$field,['status'=>400]);
        if(!is_email($data['email'])) return new WP_Error('invalid_email','Invalid email',['status'=>400]);
        if(!in_array($data['language'],self::LANGS,true)) return new WP_Error('invalid_language','Unsupported language',['status'=>400]);
        if(!in_array($data['contactMethod'],['phone','whatsapp','email'],true)) return new WP_Error('invalid_contact','Unsupported contact method',['status'=>400]);
        if($data['consent']!==true) return new WP_Error('consent_required','Privacy consent is required',['status'=>400]);
        $reference='DM-'.gmdate('ymd').'-'.strtoupper(wp_generate_password(6,false,false));
        $id=wp_insert_post(['post_type'=>'consultation_request','post_status'=>'private','post_title'=>$reference.' — '.sanitize_text_field($data['fullName']),'post_content'=>sanitize_textarea_field($data['message']??'')],true); if(is_wp_error($id)) return $id;
        foreach(['fullName','phone','email','treatment','date','time','language','contactMethod'] as $field) update_post_meta($id,'dm_request_'.$field,sanitize_text_field($data[$field]));
        return new WP_REST_Response(['success'=>true,'reference'=>$reference],201);
    }
    public static function contact_message(WP_REST_Request $request) {
        $rate=self::rate_limit('contact'); if(is_wp_error($rate)) return $rate; $data=$request->get_json_params();
        $name=sanitize_text_field($data['name']??''); $email=sanitize_email($data['email']??''); $message=sanitize_textarea_field($data['message']??'');
        if(strlen($name)<2||!is_email($email)||strlen($message)<2) return new WP_Error('invalid_request','Invalid message fields',['status'=>400]);
        $reference='MSG-'.gmdate('ymd').'-'.strtoupper(wp_generate_password(6,false,false));
        $id=wp_insert_post(['post_type'=>'contact_message','post_status'=>'private','post_title'=>$reference.' — '.$name,'post_content'=>$message],true); if(is_wp_error($id)) return $id;
        update_post_meta($id,'dm_contact_name',$name); update_post_meta($id,'dm_contact_email',$email);
        return new WP_REST_Response(['success'=>true,'reference'=>$reference],201);
    }

    public static function seed() {
        foreach(self::LANGS as $lang){if(!term_exists($lang,'content_language'))wp_insert_term(strtoupper($lang),'content_language',['slug'=>$lang]);}
        return rest_ensure_response(['success'=>true,'message'=>'Language terms are ready. Add verified content in WordPress before publishing.']);
    }

    public static function notify_revalidate(int $post_id, WP_Post $post): void {
        if(wp_is_post_revision($post_id)||(!array_key_exists($post->post_type,self::CPTS)&&$post->post_type!=='post')) return;
        $frontend=rtrim((string)get_option('dm_frontend_url',''),'/'); $secret=(string)get_option('dm_revalidate_secret',''); if(!$frontend||!$secret)return;
        wp_remote_post($frontend.'/api/revalidate',['timeout'=>3,'headers'=>['content-type'=>'application/json','x-revalidate-secret'=>$secret],'body'=>wp_json_encode(['path'=>'/'])]);
    }
}

DrMahdavi_Headless_Core::boot();
register_activation_hook(__FILE__, ['DrMahdavi_Headless_Core', 'activate']);
