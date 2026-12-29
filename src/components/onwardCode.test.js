import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react';
import OnwardCode from './onwardCode';

let div;
let root;

beforeEach(() => {
    div = document.createElement('div');
    document.body.appendChild(div);
    act(() => { root = createRoot(div); });
});

afterEach(() => {
    act(() => { root.unmount(); });
    document.body.removeChild(div);
});

it('renders a card linking to each site', () => {
    act(() => { root.render(<OnwardCode />); });
    const links = [...div.querySelectorAll('.onward-code-card-link')].map(a => a.getAttribute('href'));
    expect(links).toEqual(['https://stockory.com', 'https://carcritical.com', 'https://mtbdash.com']);
});

it('renders a Google Play badge only on the Stockory card', () => {
    act(() => { root.render(<OnwardCode />); });
    const badges = [...div.querySelectorAll('.onward-code-play-badge')];
    expect(badges.map(a => a.getAttribute('href'))).toEqual(['https://play.google.com/store/apps/details?id=com.stockory.app']);
    expect(badges[0].closest('.onward-code-card').querySelector('.onward-code-card-link').textContent).toBe('Stockory.com');
});

it('renders a screenshot in each card', () => {
    act(() => { root.render(<OnwardCode />); });
    expect(div.querySelectorAll('.onward-code-card .onward-code-screenshot').length).toBe(3);
});
