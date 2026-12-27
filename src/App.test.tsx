import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from './App';

describe('App baseline', () => {
  it('展示 CaptionFit 品牌与工程基线提示', () => {
    render(<App />);

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      'CaptionFit 字幕折行台',
    );
    expect(screen.getByText(/工程基线已就绪/)).toBeInTheDocument();
  });
});

