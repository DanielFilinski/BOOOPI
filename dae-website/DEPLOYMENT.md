# 🚀 Деплой сайта

## Варианты размещения

### 1. Vercel (Рекомендуется)

Vercel - это платформа от создателей Next.js, идеально подходит для деплоя.

```bash
# Установка Vercel CLI
npm i -g vercel

# Деплой
vercel
```

**Преимущества:**
- Автоматический CI/CD
- Бесплатный SSL
- CDN по всему миру
- Автоматические превью для pull requests

### 2. Netlify

```bash
# Установка Netlify CLI
npm i -g netlify-cli

# Сборка проекта
npm run build

# Деплой
netlify deploy --prod
```

### 3. Собственный сервер (VPS)

#### Требования:
- Node.js 18+ 
- Nginx (опционально)
- PM2 для управления процессом

#### Шаги:

1. **Сборка проекта:**
```bash
npm run build
```

2. **Установка PM2:**
```bash
npm install -g pm2
```

3. **Запуск:**
```bash
pm2 start npm --name "dae-website" -- start
pm2 save
pm2 startup
```

4. **Nginx конфигурация** (опционально):
```nginx
server {
    listen 80;
    server_name daebrest.by www.daebrest.by;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

## Переменные окружения

Создайте файл `.env.local` для production:

```env
# Production настройки
NEXT_PUBLIC_SITE_URL=https://daebrest.by
NEXT_PUBLIC_CONTACT_EMAIL=shmyga_ivan@mail.ru

# Опционально: Analytics
NEXT_PUBLIC_GA_ID=UA-XXXXXXXXX-X
```

## Оптимизация

### 1. Изображения
- Добавьте реальные изображения в `public/images/`
- Используйте WebP формат
- Оптимизируйте размеры

### 2. SEO
- Добавьте `sitemap.xml`
- Настройте `robots.txt`
- Добавьте Open Graph теги

### 3. Performance
- Включите compression в Next.js
- Настройте caching headers
- Используйте CDN для статики

## Checklist перед деплоем

- [ ] Все изображения оптимизированы
- [ ] Тестирование на разных устройствах
- [ ] Проверка accessibility
- [ ] SEO метатеги настроены
- [ ] Analytics подключен
- [ ] Форма отправки работает
- [ ] SSL сертификат установлен
- [ ] Домен настроен
- [ ] Резервное копирование настроено

## Мониторинг

### Рекомендуемые инструменты:
- **Vercel Analytics** - встроенная аналитика
- **Google Analytics** - детальная статистика
- **Sentry** - отслеживание ошибок
- **UptimeRobot** - мониторинг доступности

## Обновления

```bash
# Pull последние изменения
git pull origin main

# Установка зависимостей
npm install

# Сборка
npm run build

# Перезапуск (если используете PM2)
pm2 restart dae-website
```

## Backup

Регулярно создавайте резервные копии:
- Исходный код в Git
- База данных (если есть)
- Изображения и медиафайлы
- Конфигурационные файлы

## Поддержка

При возникновении проблем:
1. Проверьте логи: `pm2 logs dae-website`
2. Проверьте статус: `pm2 status`
3. Перезапустите: `pm2 restart dae-website`

