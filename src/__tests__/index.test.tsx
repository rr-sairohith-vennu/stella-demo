import { render } from '@rakuten-rewards/next-dev-tools/tests';
import Home from '../pages/index';

describe('Home', () => {
  it('renders "Welcome to rr-stella"', () => {
    const { container, getByText } = render(<Home />);

    expect(getByText(/rr-stella/));

    expect(container).toMatchSnapshot();
  });
});
