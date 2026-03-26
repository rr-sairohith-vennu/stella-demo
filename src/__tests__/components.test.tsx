/* eslint-disable jsx-a11y/aria-role */
import { render } from '@rakuten-rewards/next-dev-tools/tests';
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
});

describe('EmptyState', () => {
  it('renders with suggestions', () => {
    const { container, getByText } = render(<EmptyState onSuggestion={jest.fn()} />);
    expect(container).toBeTruthy();
    expect(getByText(/Stella/));
  });

  it('calls onSuggestion when clicked', () => {
    const onSuggestion = jest.fn();
    const { getByText } = render(<EmptyState onSuggestion={onSuggestion} />);
    getByText(/Synthesize/).click();
    expect(onSuggestion).toHaveBeenCalled();
  });
});

describe('Sidebar', () => {
  it('renders with new chat button', () => {
    const { container } = render(<Sidebar onNewChat={jest.fn()} />);
    expect(container).toBeTruthy();
  });

  it('calls onNewChat when clicked', () => {
    const onNewChat = jest.fn();
    const { getByText } = render(<Sidebar onNewChat={onNewChat} />);
    getByText('New chat').click();
    expect(onNewChat).toHaveBeenCalled();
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
});
