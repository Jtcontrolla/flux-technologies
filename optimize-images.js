// optimize-images.js
import imagemin from 'imagemin';
import imageminMozjpeg from 'imagemin-mozjpeg';
import imageminPngquant from 'imagemin-pngquant';
import imageminWebp from 'imagemin-webp';
import path from 'path';

const assetsFolder = path.resolve('src/assets');

(async () => {
  try {
    // Optimize JPG & PNG images and replace originals
    const optimizedFiles = await imagemin([`${assetsFolder}/*.{jpg,jpeg,png}`], {
      destination: assetsFolder,
      plugins: [
        imageminMozjpeg({ quality: 80 }),
        imageminPngquant({ quality: [0.6, 0.8] })
      ]
    });

    console.log(`Optimized ${optimizedFiles.length} JPG/PNG images!`);

    // Convert all images to WebP
    const webpFiles = await imagemin([`${assetsFolder}/*.{jpg,jpeg,png}`], {
      destination: assetsFolder,
      plugins: [imageminWebp({ quality: 80 })]
    });

    console.log(`Generated ${webpFiles.length} WebP images!`);
  } catch (err) {
    console.error('Error optimizing images:', err);
  }
})();