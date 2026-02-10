import { diskStorage } from 'multer';
import { extname, join } from 'path';
import { existsSync, mkdirSync } from 'fs';
import { BadRequestException } from '@nestjs/common';


const uploadsPath = join(__dirname, '../../uploads/logos');

if (!existsSync(uploadsPath)) {
  mkdirSync(uploadsPath, { recursive: true });
  console.log('Dossier créé:', uploadsPath);
} else {
  console.log('Dossier uploads existe:', uploadsPath);
}

export const multerConfig = {
  storage: diskStorage({
    destination: (req, file, cb) => {
      console.log('Destination upload:', uploadsPath);
      cb(null, uploadsPath);
    },
    filename: (req, file, cb) => {
      const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
      const ext = extname(file.originalname);
      const fileName = `logo-${uniqueSuffix}${ext}`;
      
      console.log('Nom fichier généré:', fileName);
      cb(null, fileName);
    },
  }),
  fileFilter: (req, file, cb) => {
    const allowedMimeTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
    
    if (allowedMimeTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new BadRequestException(
          'Type de fichier non supporté. Utilisez JPG, PNG ou WebP.'
        ),
        false
      );
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024, //5MB max
  },
};