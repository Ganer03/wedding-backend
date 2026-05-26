import { Core } from "@strapi/strapi";

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Server => ({
  host: env('HOST', '0.0.0.0'),
  port: env.int('PORT', 1337),

  url: env('PUBLIC_URL', 'https://vanya-alya-wedding.ru'),

  app: {
    keys: env('APP_KEYS')?.split(',') || [],
  },
});