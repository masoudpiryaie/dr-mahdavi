$ErrorActionPreference = "Stop"
docker compose run --rm wpcli eval 'do_action("rest_api_init"); $response = DrMahdavi_Headless_Core::seed(); echo wp_json_encode($response->get_data());'
