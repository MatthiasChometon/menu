import { createHash } from 'node:crypto';
import { BadRequestException } from '@nestjs/common';
import sharp from 'sharp';
import { CONVERSION, HASH_LENGTH } from './constants';

export const convertToWebp = async (incoming: Buffer): Promise<Buffer> => {
  try {
    return await sharp(incoming)
      // Phones store the orientation beside the pixels; without this a photo
      // taken in portrait arrives on its side.
      .rotate()
      .resize({ width: CONVERSION.maxWidth, withoutEnlargement: true })
      .webp({ quality: CONVERSION.quality })
      .toBuffer();
  } catch {
    throw new BadRequestException('That file is not an image this server can read.');
  }
};

// The hash is of the CONVERTED bytes, not of what was uploaded: the name has
// to change when the served photograph changes, and two different originals
// can convert to the same picture.
export const photoFileName = (id: string, photo: Buffer): string =>
  `${id}.${createHash('sha256').update(photo).digest('hex').slice(0, HASH_LENGTH)}.webp`;
