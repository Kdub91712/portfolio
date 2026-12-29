import React from 'react';
import PageLayout from './pageLayout';
import DeviceIcons from './deviceIcons';
import mtbdashScreenshot from '../images/mtbdash.jpg';
import carcriticalScreenshot from '../images/carcritical.jpg';
import stockoryScreenshot from '../images/stockory.jpg';
import googlePlayBadge from '../images/google-play-badge.png';

const SITES = [
    {
        title: 'Stockory.com',
        description: 'Stock research and video platform for individual investors, with companion phone and TV apps.',
        link: 'https://stockory.com',
        devices: ['phone', 'tv'],
        playStore: 'https://play.google.com/store/apps/details?id=com.stockory.app',
        image: stockoryScreenshot,
    },
    {
        title: 'CarCritical.com',
        description: 'Video catalog, specs, shops and social media for the automotive community.',
        link: 'https://carcritical.com',
        image: carcriticalScreenshot,
    },
    {
        title: 'MTBDASH.com',
        description: 'Mountain bike social media platform for finding videos, routes, and trail content.',
        link: 'https://mtbdash.com',
        image: mtbdashScreenshot,
    },
]

const OnwardCode = () => (
    <PageLayout>
        <div className="onward-code">
            <h2 className="onward-code-name">Onward Code LLC</h2>
            <p className="onward-code-tagline">
                An independent software studio building web sites and consumer apps to inform, entertain and engage users.
            </p>
            <div className="recent-projects-grid onward-code-sites">
                {SITES.map((site) => (
                    <div key={site.title} className="recent-project-card onward-code-card">
                        <img src={site.image} alt="" className="onward-code-screenshot" />
                        {/* The title link is stretched over the whole card, so the card stays clickable
                            while the Google Play badge can be a link of its own. */}
                        <a
                            href={site.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="recent-project-title onward-code-card-link"
                        >{site.title}</a>
                        <p className="recent-project-description">{site.description}</p>
                        {site.devices && <DeviceIcons devices={site.devices} />}
                        {site.playStore &&
                            <div className="onward-code-play">
                                <a
                                    href={site.playStore}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="onward-code-play-badge"
                                    aria-label={`Get the ${site.title.replace('.com', '')} Android and Google TV apps on Google Play`}
                                >
                                    <img src={googlePlayBadge} alt="Get it on Google Play" />
                                </a>
                                <p className="onward-code-trademark">Google Play and the Google Play logo are trademarks of Google LLC.</p>
                            </div>
                        }
                    </div>
                ))}
            </div>
        </div>
    </PageLayout>
);

export default OnwardCode;
