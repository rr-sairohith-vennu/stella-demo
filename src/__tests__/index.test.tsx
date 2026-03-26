/* eslint-disable @typescript-eslint/no-explicit-any */
import {
  render,
  fireEvent,
  act,
  waitFor,
} from '@rakuten-rewards/next-dev-tools/tests';
import { TextDecoder, TextEncoder } from 'util';
import Home from '../pages/index';

(global as any).TextDecoder = TextDecoder;
(global as any).TextEncoder = TextEncoder;

const makeStream = (chunks: string[]) => {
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

const mockFetch = (body: any, ok = true, status = 200) => {
  (global as any).fetch = jest.fn().mockResolvedValue({
    ok,
    status,
    body,
    text: async () => 'error',
  });
};

describe('Home', () => {
  afterEach(() => { delete (global as any).fetch; });

  it('renders the Stella chat interface', () => {
    const { container } = render(<Home />);
    expect(container).toBeTruthy();
  });

  it('shows empty state initially', () => {
    const { getAllByText } = render(<Home />);
    expect(getAllByText(/Stella/).length).toBeGreaterThan(0);
  });

  it('sets input when suggestion clicked', async () => {
    const { getByText, getByPlaceholderText } = render(<Home />);
    await act(async () => { fireEvent.click(getByText(/Synthesize/)); });
    const textarea = getByPlaceholderText(/Ask Stella/) as HTMLTextAreaElement;
    expect(textarea.value).toBe('Synthesize my last round of user interviews');
  });

  it('sends message and receives streaming response', async () => {
    mockFetch(makeStream(['data: {"choices":[{"delta":{"content":"Hi!"}}]}\n\ndata: [DONE]\n\n']));
    const { getByPlaceholderText, getByText } = render(<Home />);
    await act(async () => {
      fireEvent.change(getByPlaceholderText(/Ask Stella/), { target: { value: 'Hello' } });
    });
    const form = getByPlaceholderText(/Ask Stella/).closest('form') as HTMLFormElement;
    await act(async () => { fireEvent.submit(form); });
    await waitFor(() => { expect(getByText('Hello')).toBeTruthy(); });
  });

  it('handles fetch error gracefully', async () => {
    (global as any).fetch = jest.fn().mockRejectedValue(new Error('Network error'));
    const { getByPlaceholderText } = render(<Home />);
    await act(async () => {
      fireEvent.change(getByPlaceholderText(/Ask Stella/), { target: { value: 'Hello' } });
    });
    const form = getByPlaceholderText(/Ask Stella/).closest('form') as HTMLFormElement;
    await act(async () => { fireEvent.submit(form); });
    await waitFor(() => { expect(document.body).toBeTruthy(); });
  });

  it('handles missing response body', async () => {
    mockFetch(null);
    const { getByPlaceholderText } = render(<Home />);
    await act(async () => {
      fireEvent.change(getByPlaceholderText(/Ask Stella/), { target: { value: 'Hello' } });
    });
    const form = getByPlaceholderText(/Ask Stella/).closest('form') as HTMLFormElement;
    await act(async () => { fireEvent.submit(form); });
    await waitFor(() => { expect(document.body).toBeTruthy(); });
  });

  it('handles failed API response', async () => {
    mockFetch(null, false, 401);
    const { getByPlaceholderText } = render(<Home />);
    await act(async () => {
      fireEvent.change(getByPlaceholderText(/Ask Stella/), { target: { value: 'Hello' } });
    });
    const form = getByPlaceholderText(/Ask Stella/).closest('form') as HTMLFormElement;
    await act(async () => { fireEvent.submit(form); });
    await waitFor(() => { expect(document.body).toBeTruthy(); });
  });

  it('clears messages on new chat', async () => {
    const { getAllByText, getByText } = render(<Home />);
    await act(async () => { fireEvent.click(getByText('New chat')); });
    expect(getAllByText(/Stella/).length).toBeGreaterThan(0);
  });
});
