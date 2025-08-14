import { TextEncoder as TextEncodingEncoder } from 'text-encoding';

class TextEncoderPolyfill extends TextEncodingEncoder {
  encodeInto(input: string, dest: Uint8Array): { read: number; written: number } {
    const encoded = this.encode(input);
    dest.set(encoded);
    return { read: input.length, written: encoded.length };
  }
}

if (typeof global.TextEncoder === 'undefined') {
  global.TextEncoder = TextEncoderPolyfill as any;
}