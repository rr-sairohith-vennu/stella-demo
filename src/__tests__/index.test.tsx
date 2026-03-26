import { render } from '@rakuten-rewards/next-dev-tools/tests';
import Home from '../pages/index';

describe('Home', () => {
  it('renders the Stella chat interface', () => {
    const { container } = render(<Home />);
    expect(container).toBeTruthy();
  });
});
