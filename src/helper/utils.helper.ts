import * as sharp from 'sharp';
/**
 * Función encarga de esperar un tiempo determinado antes de devolver un Promise.
 *
 * @param {number} time - Tiempo de espera del time out
 * @returns {Promise<void>}
 */
export function sleep(time: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, time));
}

export function formatDecimal(
  amount: number | string,
  decimalCount: number = 2,
  decimal: string = '.',
  thousands: string = ',',
) {
  if (!isNumeric(amount)) return '0.00';

  decimalCount = Number.isInteger(decimalCount) ? Math.abs(decimalCount) : 2;

  const number = Number(amount);

  const negativeSign = number < 0 ? '-' : '';

  const roundedAmount = Math.abs(rounded(number, decimalCount)).toFixed(
    decimalCount,
  );

  const [integerPart, decimalPart] = roundedAmount.split('.');

  const integerFormatted = integerPart.replace(
    /\B(?=(\d{3})+(?!\d))/g,
    thousands,
  );
  let decimalFormatted = '';
  if (decimalCount) {
    decimalFormatted = decimal + (decimalPart || '0'.repeat(decimalCount));
  }

  return negativeSign + integerFormatted + decimalFormatted;
}

export function rounded(amount: number, decimalCount: number = 2): number {
  if (!isNumeric(amount)) return Number('0.00');

  const number = Number(amount);

  decimalCount = Number.isInteger(decimalCount) ? Math.abs(decimalCount) : 2;

  const negativeSign = number < 0 ? '-' : '';

  const parsedAmount = Math.abs(number);
  const fixedAmount = parsedAmount.toFixed(decimalCount);

  return Number(negativeSign + fixedAmount);
}

export function isNumeric(valor: any): boolean {
  return !isNaN(valor) && !isNaN(parseFloat(valor));
}

/**
 * Formatea un número agregando ceros delante hasta alcanzar una longitud específica.
 *
 * @param numero - El número que se va a formatear.
 * @returns El número formateado con ceros delante.
 */
export function formatNumberWithZeros(numero: number): string {
  // Convierte el número a cadena y maneja números negativos
  const numeroAbsoluto = Math.abs(numero);
  const numeroFormateado = String(numeroAbsoluto).padStart(6, '0');

  // Añade el signo negativo si el número original era negativo
  return numero < 0 ? `-${numeroFormateado}` : numeroFormateado;
}

/**
 * Función encarga de calcular el bruto de un impuesto.
 *
 * @param tax - Valor del impuesto.
 * @param amount - Valor del producto.
 * @returns {number} Valor del impuesto bruto.
 */
export function calculateTaxBruto(tax: number, amount: number): number {
  return amount / ((tax + 100) * 0.01);
}

/**
 * Función encarga de calcular el valor del impuesto.
 *
 * @param porcent - Porcentaje del impuesto.
 * @param amount - Valor del producto.
 * @returns {number} Valor del impuesto.
 */
export function calculateTax(porcent: number, amount: number): number {
  const tax = porcent / 100.0;
  return amount * tax;
}

/**
 * Obtiene la fecha actual en formato "YYYY-MM-DD".
 * @returns {string} La fecha actual en formato "YYYY-MM-DD".
 */
export function currentDate(): string {
  const date = new Date();
  // Formatea la fecha como "YYYY-MM-DD"
  const formatted_date = date.getFullYear() + "-" + ((date.getMonth() + 1) > 9 ? (date.getMonth() + 1) : '0' + (
    date.getMonth() + 1)) + "-" + (date.getDate() > 9 ? date.getDate() : '0' + date.getDate());
  return formatted_date; // Retorna la fecha formateada
}

/**
 * Obtiene la hora actual en formato "HH:MM:SS".
 * @returns {string} La hora actual en formato "HH:MM:SS".
 */
export function currentTime(): string {
  const time = new Date();
  // Formatea la hora como "HH:MM:SS"
  const formatted_time = (time.getHours() > 9 ? time.getHours() : '0' + time.getHours()) + ":" + (time.getMinutes() > 9 ? time.getMinutes() : '0' + time.getMinutes()) + ":" + (time.getSeconds() > 9 ? time.getSeconds() : '0' + time.getSeconds());
  return formatted_time; // Retorna la hora formateada
}

/**
 * Formatea una cadena de fecha en un formato de "dd/MM/yyyy"
 *
 * @param {string} date
 * @returns {string} La cadena de fecha formateada.
 */
export function formatDate(date: string): string {
  const parts = date.split('-');

  if (parts.length !== 3) {
    return 'Invalid Date';
  }

  const today = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
  const day = today.getDate() > 9 ? today.getDate() : '0' + today.getDate();
  const month =
    today.getMonth() + 1 > 9
      ? today.getMonth() + 1
      : '0' + (today.getMonth() + 1);
  const year = today.getFullYear();
  return `${day}/${month}/${year}`;
}

/**
 * Formatea una cadena de tiempo en un formato de 12 horas (por defecto) o de 24 horas.
 *
 * @param {string} time - La cadena de tiempo en formato "HH:mm" o "HH:mm:ss".
 * @param {boolean} [addSeconds=false] - Indica si se deben incluir los segundos en la salida.
 * @returns {string} La cadena de tiempo formateada.
 */
export function formatTime(time: string, addSeconds: boolean = false): string {
  try {
    const timeRegex =
      /^(0\d|1\d|2[0-4]):((0[0-9])|([1-5][0-9])|59)(?::([0-5][0-9]))?$/;
    const match = time.match(timeRegex);

    if (!match) {
      throw new Error("Invalid Time");
    }

    const parts = time.split(':');

    const HH = Number(parts[0]);
    const mm = parts[1];
    const ss = parts[2] === undefined ? '00' : parts[2];

    const thf = HH % 12 || 12;
    const ampm = HH < 12 || HH === 24 ? 'AM' : 'PM';
    const formattedHour = thf < 10 ? '0' + thf : thf;

    if (addSeconds) {
      return `${formattedHour}:${mm}:${ss} ${ampm}`;
    }

    return `${formattedHour}:${mm} ${ampm}`;
  } catch (e) {
    return (e as Error).message ?? "Invalid Time";
  }
}

/**
 * Converts pixels to millimeters
 * @param px Pixels value
 * @returns Value in millimeters
 */
export const pixelsToMillimeters = (px: number): number => {
  return px / 3.77952756;
};

/**
 * Converts millimeters to pixels
 * @param mm Millimeters value
 * @returns Value in pixels
 */
export const millimetersToPixels = (mm: number, dpi: number = 96): number => {
  return Math.round(mm * (dpi / 25.4));
};

/**
 * Converts millimeters to dots
 * @param mm Millimeters value
 * @returns Value in dots
 */
export const millimetersToDots = (mm: number, dpi: number = 203): number => {
  return Math.round((mm * dpi) / 25.4);
};

/**
 * Starts a timer and returns a function to stop the timer
 * @param label Label to identify the timer
 * @returns 
 */
export const startTimer = (label: string) => {
  const start = process.hrtime.bigint();
  return () => {
    const end = process.hrtime.bigint();
    const ms = Number(end - start) / 1_000_000;
    return ms;
  };
};


export async function convertImageToEscPos(
  image: Buffer,
  widthPx: number,
): Promise<Buffer> {
  if (!image?.length) {
    throw new Error('La imagen está vacía');
  }

  if (!Number.isFinite(widthPx) || widthPx <= 0) {
    throw new Error(`Ancho inválido: ${widthPx}`);
  }

  // Android: (printerWidthPx / 8) * 8
  const width = Math.floor(widthPx / 8) * 8;
  const rowBytes = width / 8;

  // Escalar imagen y obtener RGB.
  const { data, info } = await sharp(image)
    .flatten({ background: '#FFFFFF' })
    .resize({
      width,
      kernel: sharp.kernel.linear,
    })
    .removeAlpha()
    .toColourspace('srgb')
    .raw()
    .toBuffer({ resolveWithObject: true });

  const height = info.height;

  if (info.width !== width || info.channels < 3) {
    throw new Error('Formato de imagen inesperado');
  }

  if (height > 65535 || rowBytes > 65535) {
    throw new Error('Imagen demasiado grande para GS v 0');
  }

  console.log('Imagen procesada:', {
    width: info.width,
    height,
    channels: info.channels,
    bytes: data.length,
  });

  // Parámetros iguales a Android.
  const gamma = 0.7;
  const threshold = 120;
  const errorReduction = 0.8;

  const imageData = Buffer.alloc(rowBytes * height);

  // Floyd-Steinberg: errores de fila actual y siguiente.
  let currentError = new Float32Array(width);
  let nextError = new Float32Array(width);

  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const pixelIndex = (y * width + x) * info.channels;

      const r = data[pixelIndex];
      const g = data[pixelIndex + 1];
      const b = data[pixelIndex + 2];

      // Misma luminancia que Android.
      let gray =
        0.299 * r +
        0.587 * g +
        0.114 * b;

      gray /= 255;

      // Corrección gamma.
      gray = Math.pow(gray, gamma) * 255;

      // Aplicar error acumulado.
      gray += currentError[x];

      // Decidir si el píxel es negro.
      const isBlack = gray < threshold;

      const quantError = gray - (isBlack ? 0 : 255);

      if (isBlack) {
        const byteIndex = y * rowBytes + Math.floor(x / 8);
        const bitPosition = 7 - (x % 8);

        imageData[byteIndex] |= 1 << bitPosition;
      }

      // Propagar error: Floyd-Steinberg.
      const error = quantError * errorReduction;

      if (x + 1 < width) {
        currentError[x + 1] += error * 7 / 16;
      }

      if (y + 1 < height) {
        if (x > 0) {
          nextError[x - 1] += error * 3 / 16;
        }

        nextError[x] += error * 5 / 16;

        if (x + 1 < width) {
          nextError[x + 1] += error * 1 / 16;
        }
      }
    }

    // Pasar a la siguiente fila.
    currentError = nextError;
    nextError = new Float32Array(width);
  }

  // Cabecera ESC/POS GS v 0.
  const header = Buffer.from([
    0x1D,
    0x76,
    0x30,
    0x00,
    rowBytes & 0xFF,
    (rowBytes >> 8) & 0xFF,
    height & 0xFF,
    (height >> 8) & 0xFF,
  ]);

  // Comando completo.
  return Buffer.concat([
    header,
    imageData,
    Buffer.from([0x0A]),
  ]);
}


export function generateEscPosText(): Buffer {
  const commands: number[] = [];

  // Inicializar impresora
  commands.push(0x1B, 0x40);

  // Centrar texto
  commands.push(0x1B, 0x61, 0x01);

  // Negrita activada
  commands.push(0x1B, 0x45, 0x01);

  commands.push(
    ...Buffer.from('PRUEBA DE IMPRESION\n', 'ascii'),
  );

  // Negrita desactivada
  commands.push(0x1B, 0x45, 0x00);

  // Alinear izquierda
  commands.push(0x1B, 0x61, 0x00);

  commands.push(
    ...Buffer.from('--------------------------------\n', 'ascii'),
  );

  commands.push(
    ...Buffer.from('Prueba de comunicacion USB\n', 'ascii'),
  );

  commands.push(
    ...Buffer.from('Protocolo: ESC/POS\n', 'ascii'),
  );

  commands.push(
    ...Buffer.from('Backend: Node.js\n', 'ascii'),
  );

  commands.push(
    ...Buffer.from('Impresora: USB\n', 'ascii'),
  );

  commands.push(
    ...Buffer.from('--------------------------------\n', 'ascii'),
  );

  // Centrar mensaje final
  commands.push(0x1B, 0x61, 0x01);

  commands.push(
    ...Buffer.from('IMPRESION CORRECTA\n', 'ascii'),
  );

  // Alimentar papel
  commands.push(0x1B, 0x64, 0x04);

  return Buffer.from(commands);
}