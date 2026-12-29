import React from 'react';
import PropTypes from 'prop-types';

// Outline icons matching Stockory's own site (tickerdash's PhoneIcon and TvIcon).
const ICONS = {
    phone: {
        label: 'Phone',
        svg: (
            <>
                <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
                <path d="M10.5 18h3" />
            </>
        ),
    },
    tv: {
        label: 'TV',
        svg: (
            <>
                <rect x="2.5" y="7" width="19" height="13" rx="2.5" />
                <path d="M8 3l4 4 4-4" />
            </>
        ),
    },
};

export default function DeviceIcons({ devices, className }) {
    return (
        <ul className={['device-icons', className].filter(Boolean).join(' ')} aria-label="Available on">
            {devices.filter((d) => ICONS[d]).map((d) => (
                <li key={d} className="device-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                        strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {ICONS[d].svg}
                    </svg>
                    <span>{ICONS[d].label}</span>
                </li>
            ))}
        </ul>
    );
}

DeviceIcons.propTypes = {
    devices: PropTypes.arrayOf(PropTypes.oneOf(Object.keys(ICONS))).isRequired,
    className: PropTypes.string,
};
