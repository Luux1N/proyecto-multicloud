# Comandos útiles

## Azure

```bash
sudo apt update
sudo apt install nginx git curl nodejs npm -y
cd ~/backend
npm install express pg dotenv
pm2 restart backend-azure-1 --update-env
sudo nginx -t
sudo systemctl restart nginx
```

## AWS Amazon Linux

```bash
dnf update -y
dnf install -y nodejs20 git curl
ln -sf /usr/bin/node-20 /usr/bin/node
ln -sf /usr/bin/npm-20 /usr/bin/npm
systemctl restart backend-aws
systemctl status backend-aws --no-pager
```

## Pruebas

```bash
curl https://api.proyectomulticloud.dev
curl https://api.proyectomulticloud.dev/db
for i in {1..10}; do curl -s https://api.proyectomulticloud.dev/db | grep -o '"proveedor":"[^"]*"' | head -1; done
```
