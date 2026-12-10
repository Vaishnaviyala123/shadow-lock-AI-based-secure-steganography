// Steganography utility functions for hiding data in images using LSB technique

export const encodeMessageInImage = async (
  imageFile: File,
  message: string,
  password: string
): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context not available'));
          return;
        }

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        const passwordBytes = new TextEncoder().encode(password);
        if (passwordBytes.length === 0) {
          reject(new Error('Password is required'));
          return;
        }

        const messageBytes = new TextEncoder().encode(message);
        const encryptedMessage = xorBytes(messageBytes, passwordBytes);
        const lengthPrefix = new TextEncoder().encode(`${encryptedMessage.length}:`);
        const payload = new Uint8Array(lengthPrefix.length + encryptedMessage.length);
        payload.set(lengthPrefix);
        payload.set(encryptedMessage, lengthPrefix.length);

        // Check if image is large enough
        if (payload.length * 8 > data.length / 4) {
          reject(new Error('Image too small for message'));
          return;
        }

        // Embed binary data into image using LSB
        for (let i = 0; i < payload.length * 8; i++) {
          const bit = (payload[Math.floor(i / 8)] >> (7 - (i % 8))) & 1;
          data[i * 4] = (data[i * 4] & 0xFE) | bit;
        }

        ctx.putImageData(imageData, 0, 0);
        canvas.toBlob((blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('Failed to create blob'));
          }
        }, 'image/png');
      };
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = e.target?.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(imageFile);
  });
};

export const decodeMessageFromImage = async (
  imageFile: File,
  password: string
): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Canvas context not available'));
          return;
        }

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        try {
          const pixelCount = data.length / 4;
          const readByte = (byteIndex: number) => {
            let value = 0;
            for (let bit = 0; bit < 8; bit++) {
              const pixelIndex = byteIndex * 8 + bit;
              value = (value << 1) | (data[pixelIndex * 4] & 1);
            }
            return value;
          };

          let lengthEnd = -1;
          let lengthText = '';
          for (let byteIndex = 0; (byteIndex + 1) * 8 <= pixelCount; byteIndex++) {
            const value = readByte(byteIndex);
            if (value === 58) {
              lengthEnd = byteIndex;
              break;
            }
            lengthText += String.fromCharCode(value);
            if (lengthText.length > 10 || !/^\d*$/.test(lengthText)) {
              reject(new Error('No hidden message found'));
              return;
            }
          }

          if (lengthEnd === -1 || lengthText.length === 0) {
            reject(new Error('No hidden message found'));
            return;
          }

          const length = Number(lengthText);
          const messageStartByte = lengthEnd + 1;
          if (!Number.isSafeInteger(length) || length < 0 ||
              (messageStartByte + length) * 8 > pixelCount) {
            reject(new Error('Failed to decode or wrong password'));
            return;
          }

          const encryptedMessage = new Uint8Array(length);
          for (let i = 0; i < length; i++) {
            encryptedMessage[i] = readByte(messageStartByte + i);
          }

          const passwordBytes = new TextEncoder().encode(password);
          if (passwordBytes.length === 0) {
            reject(new Error('Password is required'));
            return;
          }

          const decryptedMessage = new TextDecoder('utf-8', { fatal: true })
            .decode(xorBytes(encryptedMessage, passwordBytes));
          resolve(decryptedMessage);
        } catch (error) {
          reject(new Error('Failed to decode or wrong password'));
        }
      };
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = e.target?.result as string;
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(imageFile);
  });
};

const xorBytes = (input: Uint8Array, key: Uint8Array): Uint8Array => {
  const result = new Uint8Array(input.length);
  for (let i = 0; i < input.length; i++) {
    result[i] = input[i] ^ key[i % key.length];
  }
  return result;
};
