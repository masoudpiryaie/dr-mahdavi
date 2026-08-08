#!/usr/bin/env bash
set -euo pipefail
docker compose run --rm wpcli eval 'do_action("rest_api_init"); $r = new WP_REST_Request("POST", "/drmahdavi/v1/seed"); $response = DrMahdavi_Headless_Core::seed(); echo wp_json_encode($response->get_data());'
