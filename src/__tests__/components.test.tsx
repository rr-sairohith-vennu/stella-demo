/* eslint-disable jsx-a11y/aria-role */
import { render, fireEvent } from '@rakuten-rewards/next-dev-tools/tests';
import ChatMessage from '../components/ChatMessage';
import EmptyState from '../components/EmptyState';
import Sidebar from '../components/Sidebar';
import ChatInput from '../components/ChatInput';

describe('ChatMessage', () => {
  it('renders assistant message', () => {
    const { container } = render(<ChatMessage role="assistant" content="Hello!" />);
    expect(container).toBeTruthy();
  });

  it('renders user message', () => {
    const { container } = render(<ChatMessage role="user" content="Hi there" />);
    expect(container).toBeTruthy();
  });

  it('renders multiline content', () => {
    const { container } = render(<ChatMessage role="assistant" content={'Line 1\nLine 2'} />);
    expect(container).toBeTruthy();
  });

  it('renders empty content', () => {
    const { container } = render(<ChatMessage role="assistant" content="" />);
    expect(container).toBeTruthy();
  });
});

describe('EmptyState', () => {
  it('renders with suggestions', () => {
    const { container, getByText } = render(<EmptyState onSuggestion={jest.fn()} />);
    expect(container).toBeTruthy();
    expect(getByText(/Stella/));
  });

  it('calls onSuggestion when suggestion clicked', () => {
    const onSuggestion = jest.fn();
    const { getByText } = render(<EmptyState onSuggestion={onSuggestion} />);
    fireEvent.click(getByText(/Synthesize/));
    expect(onSuggestion).toHaveBeenCalledWith('Synthesize my last round of user interviews');
  });

  it('calls onSuggestion for each suggestion', () => {
    const onSuggestion = jest.fn();
    const { getByText } = render(<EmptyState onSuggestion={onSuggestion} />);
    fireEvent.click(getByText(/research plan/));
    expect(onSuggestion).toHaveBeenCalledWith('Help me write a research plan for checkout');
  });
});

describe('Sidebar', () => {
  it('renders with new chat button', () => {
    const { getByText } = render(<Sidebar onNewChat={jest.fn()} />);
    expect(getByText('New chat')).toBeTruthy();
  });

  it('calls onNewChat when clicked', () => {
    const onNewChat = jest.fn();
    const { getByText } = render(<Sidebar onNewChat={onNewChat} />);
    fireEvent.click(getByText('New chat'));
    expect(onNewChat).toHaveBeenCalled();
  });

  it('collapses sidebar on toggle', () => {
    const { getByLabelText } = render(<Sidebar onNewChat={jest.fn()} />);
    const toggleBtn = getByLabelText('Collapse sidebar');
    fireEvent.click(toggleBtn);
    expect(getByLabelText('Expand sidebar')).toBeTruthy();
  });

  it('shows example chats', () => {
    const { getByText } = render(<Sidebar onNewChat={jest.fn()} />);
    expect(getByText('Checkout flow pain points')).toBeTruthy();
  });
});

describe('ChatInput', () => {
  it('renders with empty input', () => {
    const { container } = render(
      <ChatInput input="" onInputChange={jest.fn()} onSubmit={jest.fn()} isLoading={false} />,
    );
    expect(container).toBeTruthy();
  });

  it('renders with loading state', () => {
    const { container } = render(
      <ChatInput input="test" onInputChange={jest.fn()} onSubmit={jest.fn()} isLoading />,
    );
    expect(container).toBeTruthy();
  });

  it('calls onInputChange when typing', () => {
    const onInputChange = jest.fn();
    const { getByPlaceholderText } = render(
      <ChatInput input="" onInputChange={onInputChange} onSubmit={jest.fn()} isLoading={false} />,
    );
    fireEvent.change(getByPlaceholderText(/Ask Stella/), { target: { value: 'hello' } });
    expect(onInputChange).toHaveBeenCalledWith('hello');
  });

  it('calls onSubmit on form submit', () => {
    const onSubmit = jest.fn();
    const { getByPlaceholderText } = render(
      <ChatInput input="hello" onInputChange={jest.fn()} onSubmit={onSubmit} isLoading={false} />,
    );
    fireEvent.submit(getByPlaceholderText(/Ask Stella/).closest('form'));
    expect(onSubmit).toHaveBeenCalled();
  });
});
