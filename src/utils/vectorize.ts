import { vectorize, type ColorMode, type Hierarchical, type PathSimplifyMode } from '@neplex/vectorizer';

/**
 * Options for the vectorization process.
 * Maps to the @neplex/vectorizer Config interface.
 */
export interface VectorizeOptions {
  colorMode?: ColorMode;
  hierarchical?: Hierarchical;
  filterSpeckle?: number;
  colorPrecision?: number;
  layerDifference?: number;
  mode?: PathSimplifyMode;
  cornerThreshold?: number;
  lengthThreshold?: number;
  maxIterations?: number;
  spliceThreshold?: number;
  pathPrecision?: number;
}

/**
 * Vectorizes a raster image buffer into an SVG string.
 * Uses @neplex/vectorizer (Rust-based vtracer).
 * 
 * Note: We use numeric literals for enums to bypass 'isolatedModules' restrictions 
 * on const enums from external libraries.
 */
export async function vectorizeImage(buffer: Buffer, options: VectorizeOptions = {}): Promise<string> {
  try {
    // Mapping options to the library's Config interface with professional defaults
    // Numeric values match the library's const enums:
    // ColorMode.Color = 0
    // Hierarchical.Stacked = 0
    // PathSimplifyMode.Spline = 2
    const config = {
      colorMode: options.colorMode ?? 0,
      hierarchical: options.hierarchical ?? 0,
      filterSpeckle: options.filterSpeckle ?? 4,
      colorPrecision: options.colorPrecision ?? 6,
      layerDifference: options.layerDifference ?? 16,
      mode: options.mode ?? 2,
      cornerThreshold: options.cornerThreshold ?? 60,
      lengthThreshold: options.lengthThreshold ?? 4,
      maxIterations: options.maxIterations ?? 10,
      spliceThreshold: options.spliceThreshold ?? 45,
      pathPrecision: options.pathPrecision ?? 2,
    };

    const svg = await vectorize(buffer, config as any);
    return svg;
  } catch (error) {
    console.error('Vectorization error:', error);
    throw new Error('Failed to vectorize image');
  }
}
