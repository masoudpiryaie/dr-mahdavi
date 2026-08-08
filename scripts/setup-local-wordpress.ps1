$ErrorActionPreference = "Stop"
docker compose up -d db wordpress adminer
Write-Host "Waiting for WordPress..."
for ($i = 0; $i -lt 60; $i++) {
  try { Invoke-WebRequest -UseBasicParsing http://localhost:8080 | Out-Null; break } catch { Start-Sleep -Seconds 2 }
}
docker compose run --rm wpcli core is-installed
if ($LASTEXITCODE -ne 0) { docker compose run --rm wpcli core install --url=http://localhost:8080 --title="Dr. Mahdavi Local CMS" --admin_user=admin --admin_password=admin-local-only --admin_email=admin@example.test --skip-email }
docker compose run --rm wpcli plugin activate drmahdavi-headless-core
docker compose run --rm wpcli rewrite structure '/%postname%/' --hard
Invoke-WebRequest -UseBasicParsing http://localhost:8080/wp-json/drmahdavi/v1/health | Select-Object -ExpandProperty Content
Write-Host "WordPress: http://localhost:8080 | Admin: http://localhost:8080/wp-admin | Adminer: http://localhost:8081"
