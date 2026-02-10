import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { NestExpressApplication } from '@nestjs/platform-express'; // ✅ AJOUTÉ
import { join } from 'path'; // ✅ AJOUTÉ

async function bootstrap() {
  // ✅ MODIFIÉ - Spécifier le type NestExpressApplication
  const app = await NestFactory.create<NestExpressApplication>(AppModule);
  
  // ✅ AJOUTÉ - Servir les fichiers statiques (logos)
  app.useStaticAssets(join(__dirname, '../uploads'), {
    prefix: '/uploads/', // URL prefix
  });

  // ✅ AJOUTÉ - Activer CORS si pas déjà fait
  app.enableCors();

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();