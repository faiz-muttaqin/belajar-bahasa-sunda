# Deployment Belajar Bahasa Sunda

Timer `belajar-bahasa-sunda-deploy.timer` mengecek branch `main` di GitHub setiap lima menit. Commit baru dibangun di clone khusus milik user `belajar-sunda`. Hasilnya disimpan di `/srv/belajar-bahasa-sunda-releases`, dan Nginx membaca symlink `current`. Jika uji HTTP lokal gagal, symlink dikembalikan ke rilis sebelumnya. Tiga rilis terbaru disimpan.

## Pemasangan VPS

Jalankan dari root repo sebagai `root`. Siapkan `git`, `curl`, Nginx, systemd, serta biner `node` sesuai `.nvmrc` dan `bun` dari toolchain proyek. Letakkan kedua biner di `/opt/belajar-bahasa-sunda/bin` dengan izin eksekusi untuk user deploy.

```bash
useradd --system --user-group --home-dir /var/lib/belajar-bahasa-sunda \
  --shell /usr/sbin/nologin belajar-sunda
install -d -m 0750 -o belajar-sunda -g belajar-sunda /var/lib/belajar-bahasa-sunda
install -d -m 0755 -o belajar-sunda -g belajar-sunda /srv/belajar-bahasa-sunda-releases
install -d -m 0755 /opt/belajar-bahasa-sunda/bin /usr/local/libexec/belajar-bahasa-sunda
install -m 0755 deploy/update.sh /usr/local/libexec/belajar-bahasa-sunda/update.sh
install -m 0644 deploy/belajar-bahasa-sunda-deploy.{service,timer} /etc/systemd/system/
runuser -u belajar-sunda -- git clone --single-branch --branch main \
  https://github.com/faiz-muttaqin/belajar-bahasa-sunda.git /var/lib/belajar-bahasa-sunda/source

site=belajar-bahasa-sunda.faizmuttaqin.com.conf
mkdir -p /var/www/letsencrypt
install -m 0644 "deploy/$site" "/etc/nginx/sites-available/$site"
ln -s "/etc/nginx/sites-available/$site" "/etc/nginx/sites-enabled/$site"
nginx -t && systemctl reload nginx

systemctl daemon-reload
systemctl start belajar-bahasa-sunda-deploy.service
systemctl enable --now belajar-bahasa-sunda-deploy.timer
```

Terapkan perubahan pada file di `deploy/` dengan memasang ulang file yang berubah di server.

## DNS dan HTTPS

Arahkan record DNS untuk `belajar-bahasa-sunda.faizmuttaqin.com` ke VPS. Setelah URL HTTP tersebut menjangkau Nginx, terbitkan sertifikat dengan Certbot dan pasang snippet TLS.

```bash
certbot certonly --webroot -w /var/www/letsencrypt -d belajar-bahasa-sunda.faizmuttaqin.com
install -m 0644 deploy/belajar-bahasa-sunda-tls.conf /etc/nginx/snippets/
nginx -t && systemctl reload nginx
```

Timer `certbot.timer` menangani pembaruan sertifikat. Siapkan deploy hook Certbot yang menjalankan `nginx -t && systemctl reload nginx` setelah pembaruan berhasil.

## Pemeriksaan dan percobaan ulang

```bash
journalctl -u belajar-bahasa-sunda-deploy.service -n 50 --no-pager
systemctl list-timers belajar-bahasa-sunda-deploy.timer
curl --resolve belajar-bahasa-sunda.faizmuttaqin.com:80:127.0.0.1 \
  http://belajar-bahasa-sunda.faizmuttaqin.com/
```

Jika `bun run build` gagal, timer menunggu commit baru. Setelah memperbaiki masalah pada server, paksa build ulang commit yang sama dengan perintah berikut.

```bash
runuser -u belajar-sunda -- env FORCE=1 PATH=/opt/belajar-bahasa-sunda/bin:/usr/bin:/bin \
  /usr/local/libexec/belajar-bahasa-sunda/update.sh
```
