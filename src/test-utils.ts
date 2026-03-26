import { TextDecoder, TextEncoder } from 'util';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
(global as any).TextDecoder = TextDecoder;
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(global as any).TextEncoder = TextEncoder;

export const makeStream = (chunks: string[]) => {
  let i = 0;
  return {
    getReader: () => ({
      read: jest.fn().mockImplementation(async () => {
        if (i < chunks.length) {
          const chunk = chunks[i];
          i += 1;
          return { done: false, value: new TextEncoder().encode(chunk) };
        }
        return { done: true, value: undefined };
      }),
    }),
  };
};
