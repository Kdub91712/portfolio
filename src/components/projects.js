import React, { useState } from 'react'
import PropTypes from 'prop-types';
import PageLayout from './pageLayout';
import DeviceIcons from './deviceIcons';
import mtbdashScreenshot from '../images/mtbdash.jpg';
import carcriticalScreenshot from '../images/carcritical.jpg';
import stockoryScreenshot from '../images/stockory.jpg';
import googlePlayBadge from '../images/google-play-badge.png';

const PROJECT_GROUPS = [
    { key: 'microservices_campspot',        heading: 'Microservices Work - Campspot.com, Denver, CO (2022-2024)', hidden: false },
    { key: 'microservices_neighborhoods',        heading: 'Microservices Work - Neighborhoods.com, Chicago, IL (2019-2022)', hidden: false },
    { key: 'partnerships',         heading: 'Partnerships Work - DialogTech, Chicago, IL (2015-2019)',          hidden: false },
    { key: 'professional_services',heading: 'Professional Services Work - DialogTech, Chicago, IL (2012-2015)', hidden: true  },
];

export default function Projects({
    projects,
    projectDetails,
    projectTechnologies,
    showMoreProjects,
    showMore,
    currentProjectIndex,
    nextProjectIndex,
    increaseProjectIndex,
    decreaseProjectIndex
}) {
    const [hide, setHide] = useState(1);
    const [show, setShow] = useState(2);
    const [showGallery, setShowGallery] = useState(true);
    const [showList, setShowList] = useState(false);

    const rotateNext = (previousId, nextId) => {
        setTimeout(function(){
            let wrapper = document.getElementById('project-content-wrapper-' + previousId)
            wrapper.classList.add('previous');
        }, 50);

        setTimeout(function(){
            let wrapper = document.getElementById('project-content-wrapper-' + previousId)
            wrapper.style.display = 'none';
            wrapper.classList.remove('previous');
            wrapper.classList.add('next');
        }, 300);

        setTimeout(function(){
            let wrapper = document.getElementById('project-content-wrapper-' + nextId)
            wrapper.style.display = 'block';
        }, 350);

        setTimeout(function(){
            let wrapper = document.getElementById('project-content-wrapper-' + nextId)
            wrapper.classList.remove('next');
        }, 500);

        setTimeout(() => {
            setShow(prev => prev === 1 ? 2 : 1);
            setHide(prev => prev === 2 ? 1 : 2);
            increaseProjectIndex();
        }, 600);
    }

    const rotatePrevious = (previousId, nextId) => {
        setTimeout(function(){
            let wrapper = document.getElementById('project-content-wrapper-' + previousId)
            wrapper.classList.add('previous');
        }, 50);

        setTimeout(function(){
            let wrapper = document.getElementById('project-content-wrapper-' + previousId)
            wrapper.style.display = 'none';
            wrapper.classList.remove('previous');
            wrapper.classList.add('next');
        }, 300);

        setTimeout(function(){
            let wrapper = document.getElementById('project-content-wrapper-' + nextId)
            wrapper.style.display = 'block';
        }, 350);

        setTimeout(function(){
            let wrapper = document.getElementById('project-content-wrapper-' + nextId)
            wrapper.classList.remove('next');
        }, 500);

        setTimeout(() => {
            setShow(prev => prev === 1 ? 2 : 1);
            setHide(prev => prev === 2 ? 1 : 2);
            decreaseProjectIndex();
        }, 600);
    }

    const formatProjectName = (projectName) => {
        projectName = projectName.split(' ');
        projectName = projectName.join('_');
        projectName = projectName.toLowerCase();
        projectName = projectName.replace("_integration", "");
        projectName = projectName.replace("_for_ifbyphone", "");
        projectName = projectName.replace("_for_dialogtech", "");
        projectName = projectName.replace("_for_neighborhoods.com", "");
        return projectName;
    }

    const parsePodcastLink = (projectDetails) => {
        return projectDetails.split('|')[1];
    }

    const parseDescription = (projectDescription) => {
        return projectDescription.split('|')[0];
    }

    const renderProjectDetails = (projectName) => {
        if (projectName === 'MTBDASH.com') {
            return (
                <div className="project-featured">
                    <div className="project-featured-image-wrap">
                        <a href="https://mtbdash.com" target="_blank" rel="noopener noreferrer">
                            <img src={mtbdashScreenshot} alt="MTBDASH.com" className="project-featured-screenshot" />
                        </a>
                    </div>
                    <div className="project-featured-description">
                        <p>Mountain bike social media platform for finding videos, routes, and trail content.</p>
                        <p>Built with Django, React and Docker.</p>
                        <a href="https://mtbdash.com" target="_blank" rel="noopener noreferrer">Visit MTBDASH.com</a>
                    </div>
                </div>
            );
        }

        if (projectName === 'CarCritical.com') {
            return (
                <div className="project-featured">
                    <div className="project-featured-image-wrap">
                        <a href="https://carcritical.com" target="_blank" rel="noopener noreferrer">
                            <img src={carcriticalScreenshot} alt="CarCritical.com" className="project-featured-screenshot" />
                        </a>
                    </div>
                    <div className="project-featured-description">
                        <p>Video catalog, specs, shops and social media for the automotive community.</p>
                        <p>Built with Django, React and Docker.</p>
                        <a href="https://carcritical.com" target="_blank" rel="noopener noreferrer">Visit CarCritical.com</a>
                    </div>
                </div>
            );
        }

        if (projectName === 'Stockory.com') {
            return (
                <div className="project-featured">
                    <div className="project-featured-image-wrap">
                        <a href="https://stockory.com" target="_blank" rel="noopener noreferrer">
                            <img src={stockoryScreenshot} alt="Stockory.com" className="project-featured-screenshot" />
                        </a>
                    </div>
                    <div className="project-featured-description">
                        <p>Stock research and video platform for individual investors, with companion apps for phones and TVs.</p>
                        <p>Built with Django, Next.js and Docker, with React Native for the phone and TV apps.</p>
                        <DeviceIcons devices={['phone', 'tv']} className="project-featured-devices" />
                        <a href="https://play.google.com/store/apps/details?id=com.stockory.app" target="_blank" rel="noopener noreferrer" className="project-featured-app-badge" aria-label="Get the Stockory Android and Google TV apps on Google Play">
                            <img src={googlePlayBadge} alt="Get it on Google Play" />
                        </a>
                        <p className="project-featured-trademark">Google Play and the Google Play logo are trademarks of Google LLC.</p>
                        <a href="https://stockory.com" target="_blank" rel="noopener noreferrer">Visit Stockory.com</a>
                    </div>
                </div>
            );
        }

        projectName = formatProjectName(projectName);

        return (
            <div className="project-details">
                <div className="goal-content">
                    <div className="detail-header-text">What was the goal?</div>
                    <div>
                    { projectDetails.length > 0 &&
                        projectDetails.filter(item => item.project_name === projectName).map((value) =>
                            <p key={value.project_name}>{parseDescription(value.details)}
                                {parsePodcastLink(value.details) && <a target="_blank" rel="noopener noreferrer" href={parsePodcastLink(value.details)}>Hear more about this project</a>}
                            </p>
                        )
                    }
                    </div>
                </div>
                <div className="tech-content">
                    <div className="detail-header-text">What technologies were used?</div>
                    <div>
                        <ul>
                            { projectTechnologies.length > 0 &&
                                projectTechnologies.filter(item => item.project_name === projectName).map((value) =>
                                    <li key={value.technology}>{value.technology}</li>
                                )
                            }
                        </ul>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <PageLayout>
            {projects.all_projects && showGallery &&
                <div className="project-button-wrapper">
                    <button className="project-button" onClick={() => { setShowList(true); setShowGallery(false); }}>List View</button>
                </div>
            }

            {projects.all_projects && showList &&
                <div className="project-button-wrapper">
                    <button className="project-button" onClick={() => { setShowList(false); setShowGallery(true); }}>Gallery View</button>
                </div>
            }

            {showGallery &&
                <div className="project-rotator">
                    <div className="project-carousel">
                        <button
                            className="carousel-arrow"
                            onClick={() => rotatePrevious(hide, show)}
                            disabled={!projects.all_projects || currentProjectIndex === 0}
                        >&#8592;</button>

                        <div className="carousel-track">
                            <div className="project-content-wrapper" id="project-content-wrapper-1">
                                {projects.all_projects && show === 2 && projects.all_projects[currentProjectIndex] &&
                                    <div className="project-content">
                                        <div className="project-header">{projects.all_projects[currentProjectIndex]}</div>
                                        {renderProjectDetails(projects.all_projects[currentProjectIndex])}
                                    </div>
                                }
                                {projects.all_projects && show === 1 && projects.all_projects[nextProjectIndex] &&
                                    <div className="project-content">
                                        <div className="project-header">{projects.all_projects[nextProjectIndex]}</div>
                                        {renderProjectDetails(projects.all_projects[nextProjectIndex])}
                                    </div>
                                }
                            </div>

                            <div className="project-content-wrapper next" id="project-content-wrapper-2">
                                {projects.all_projects && show === 2 && projects.all_projects[nextProjectIndex] &&
                                    <div className="project-content">
                                        <div className="project-header">{projects.all_projects[nextProjectIndex]}</div>
                                        {renderProjectDetails(projects.all_projects[nextProjectIndex])}
                                    </div>
                                }
                                {projects.all_projects && show === 1 && projects.all_projects[currentProjectIndex] &&
                                    <div className="project-content">
                                        <div className="project-header">{projects.all_projects[currentProjectIndex]}</div>
                                        {renderProjectDetails(projects.all_projects[currentProjectIndex])}
                                    </div>
                                }
                            </div>
                        </div>

                        <button
                            className="carousel-arrow"
                            onClick={() => rotateNext(hide, show)}
                            disabled={!projects.all_projects || nextProjectIndex >= projects.all_projects.length}
                        >&#8594;</button>
                    </div>

                    {projects.all_projects &&
                        <div className="project-counter">
                            {currentProjectIndex + 1} / {projects.all_projects.length}
                        </div>
                    }
                </div>
            }

            {showList &&
                <div className="text-area">
                    <h3>Projects:</h3>
                    <ul>
                        {PROJECT_GROUPS.filter(g => !g.hidden).map(({ key, heading }) => (
                            <React.Fragment key={key}>
                                <li><b>{heading}</b></li>
                                <ul>
                                    {projects[key] && projects[key].map((project, i) =>
                                        <li key={i}>{project}</li>
                                    )}
                                </ul>
                            </React.Fragment>
                        ))}
                    </ul>

                    {!showMoreProjects &&
                        <a href="/" className="show-more" onClick={(e) => showMore(e)}>Show More Projects...</a>
                    }

                    {showMoreProjects &&
                        <>
                        <a href="/" className="show-more" onClick={(e) => showMore(e)}>Show Less Projects...</a>
                        <ul>
                            {PROJECT_GROUPS.filter(g => g.hidden).map(({ key, heading }) => (
                                <React.Fragment key={key}>
                                    <li><b>{heading}</b></li>
                                    <ul>
                                        {projects[key] && projects[key].map((project, i) =>
                                            <li key={i}>{project}</li>
                                        )}
                                    </ul>
                                </React.Fragment>
                            ))}
                        </ul>
                        </>
                    }
                </div>
            }
        </PageLayout>
    )
}

Projects.propTypes = {
    projects: PropTypes.object,
    increaseProjectIndex: PropTypes.func,
    decreaseProjectIndex: PropTypes.func,
    currentProjectIndex: PropTypes.number,
    nextProjectIndex: PropTypes.number,
    showMore: PropTypes.func
}
