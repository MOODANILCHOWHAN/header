import { initAuth, getAuthState, login, logout } from '../auth/global-auth';

export class SharedHeader extends HTMLElement {
  state = {
    authenticated: false,
    role: null as 'jobseeker' | 'employer' | null,
    user: null as any
  };

  async connectedCallback() {
    await initAuth();
    this.refreshState();
    this.render();

    window.addEventListener('auth:ready', () => {
      this.refreshState();
      this.render();
    });
  }

  refreshState() {
    const auth = getAuthState();
    this.state.authenticated = auth.authenticated;
    this.state.user = auth.user;

 if (auth.roles && auth.roles.indexOf('jobseeker') !== -1) {

      this.state.role = 'jobseeker';
    } else if (auth.roles && auth.roles.indexOf('employer') !== -1) {
      this.state.role = 'employer';
    } else {
      this.state.role = null;
    }
  }

  render() {
    const { authenticated, role, user } = this.state;
    const isJobseeker = authenticated && role === 'jobseeker';
    const isEmployer = authenticated && role === 'employer';

    this.innerHTML = `
<nav class="navbar navbar-expand-lg navbar-default fixed-top navbar-light spclNavbar ${isJobseeker ? 'afterJSLogin' : ''}">
    <div class='pubHeader container-fluid'>
        <a class="navbar-brand navBrandDisplay" href="/">
            <img src="${isJobseeker ? 'assets/img/logo-white.svg' : 'assets/img/logo.svg'}" alt="Gradsiren Logo" class="logo" fetchpriority="high" decoding="async" /> 
        </a>
        
        <button class="navbar-toggler border-0" type="button" id="navToggle">
            ${!isJobseeker ? '<span class="navbar-toggler-icon"></span>' : '<img src="assets/img/jobseeker/menubar.png" width="32" alt="Menu">'}
        </button>

        <!-- Mobile Menu Modal -->
        <div id="mobileMenuModal" class="customMobileMenuModal gray modal-lg" style="display: none;">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <button type="button" class="close pull-right" id="closeMobileMenu">
                            <span aria-hidden="true">&times;</span>
                        </button>
                    </div>
                    <div class="modal-body btm-height">
                        <ul>
                            ${role === 'jobseeker' ? `
                            <li class="border-bottom mb-3">
                                <a class="btn btn-link btn-block clearfix border-0 p-0" href="/feed">
                                    <div class="pull-left float-left">Home</div>
                                    <span class="float-right pull-right mt-1 height_25px width_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </a>
                            </li>
                            <li class="border-bottom mb-3">
                                <a class="btn btn-link btn-block clearfix border-0 p-0" href="/mynetwork">
                                    <div class="pull-left float-left">My Network</div>
                                    <span class="float-right pull-right mt-1 width_25px height_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </a>
                            </li>
                            ` : ''}
                            
                            <li class="border-bottom mb-3">
                                <button class="btn btn-link btn-block clearfix border-0 p-0" data-link="/find-jobs/all-jobs">
                                    <div class="pull-left float-left">Find Jobs</div>
                                    <span class="float-right pull-right mt-1 height_25px width_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </button>
                            </li>
                            
                            <li class="border-bottom mb-3">
                                <button class="btn btn-link btn-block clearfix border-0 p-0" data-link="/career-advice">
                                    <div class="pull-left float-left">Career Advice</div>
                                    <span class="float-right pull-right mt-1 height_25px width_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </button>
                            </li>
                            
                            <li class="border-bottom mb-3">
                                <button class="btn btn-link btn-block clearfix border-0 p-0" data-link="/explore-internships">
                                    <div class="pull-left float-left">Explore Internships</div>
                                    <span class="float-right pull-right mt-1 height_25px width_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </button>
                            </li>
                            
                            <li class="border-bottom mb-3">
                                <button class="btn btn-link btn-block clearfix border-0 p-0" data-link="/explore-companies">
                                    <div class="pull-left float-left">Browse Companies</div>
                                    <span class="float-right pull-right mt-1 height_25px width_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </button>
                            </li>
                            
                            ${!isJobseeker ? `
                            <li class="border-bottom mb-3">
                                <button class="btn btn-link btn-block clearfix border-0 p-0" data-link="/employers">
                                    <div class="pull-left float-left">Employer / Post Jobs Free</div>
                                    <span class="float-right pull-right mt-1 height_25px width_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </button>
                            </li>
                            <li class="border-bottom mb-3">
                                <button class="btn btn-link btn-block clearfix border-0 p-0" id="loginBtnMobile">
                                    <div class="pull-left float-left">Log In </div>
                                    <span class="float-right pull-right mt-1 height_25px width_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </button>
                            </li>
                            <li class="border-bottom mb-3">
                                <button class="btn btn-link btn-block clearfix border-0 p-0" id="signupBtnMobile">
                                    <div class="pull-left float-left"> Sign Up</div>
                                    <span class="float-right pull-right mt-1 height_25px width_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </button>
                            </li>
                            ` : ''}
                            
                            ${role === 'jobseeker' ? `
                            <li class="border-bottom mb-3">
                                <a class="btn btn-link btn-block clearfix border-0 p-0" href="/profile">
                                    <div class="pull-left float-left">View Profile</div>
                                    <span class="float-right pull-right mt-1 height_25px width_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </a>
                            </li>
                            <li class="border-bottom mb-3">
                                <a class="btn btn-link btn-block clearfix border-0 p-0" href="/user-eportfolio?type=My Projects">
                                    <div class="pull-left float-left">ePortfolio</div>
                                    <span class="float-right pull-right mt-1 height_25px width_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </a>
                            </li>
                            <li class="border-bottom mb-3">
                                <a class="btn btn-link btn-block clearfix border-0 p-0" href="/messages">
                                    <div class="pull-left float-left">Messaging</div>
                                    <span class="float-right pull-right mt-1 height_25px width_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </a>
                            </li>
                            <li class="border-bottom mb-3">
                                <a class="btn btn-link btn-block clearfix border-0 p-0" href="/myjobs">
                                    <div class="pull-left float-left">My Jobs</div>
                                    <span class="float-right pull-right mt-1 height_25px width_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </a>
                            </li>
                            <li class="border-bottom mb-3">
                                <a class="btn btn-link btn-block clearfix border-0 p-0" href="/jsnotifications/viewAll">
                                    <div class="pull-left float-left">Notifications</div>
                                    <span class="float-right pull-right mt-1 height_25px width_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </a>
                            </li>
                            <li class="border-bottom mb-3">
                                <a class="btn btn-link btn-block clearfix border-0 p-0" href="/feed/my-items/resumemanagement">
                                    <div class="pull-left float-left">Resume Management</div>
                                    <span class="float-right pull-right mt-1 width_25px height_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </a>
                            </li>
                            <li class="border-bottom mb-3">
                                <a class="btn btn-link btn-block clearfix border-0 p-0" href="/contributions/Company">
                                    <div class="pull-left float-left">Contributions</div>
                                    <span class="float-right pull-right mt-1 height_25px width_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </a>
                            </li>
                            <li class="border-bottom mb-3">
                                <a class="btn btn-link btn-block clearfix border-0 p-0" href="/create-company/setup/new">
                                    <div class="pull-left float-left">Create a company page</div>
                                    <span class="float-right pull-right mt-1 width_25px height_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </a>
                            </li>
                            <li class="border-bottom mb-3">
                                <a class="btn btn-link btn-block clearfix border-0 p-0" href="/claim/claim-company">
                                    <div class="pull-left float-left">Claim a company page</div>
                                    <span class="float-right pull-right mt-1 width_25px height_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </a>
                            </li>
                            <li class="border-bottom mb-3">
                                <a class="btn btn-link btn-block clearfix border-0 p-0" href="/my-settings">
                                    <div class="pull-left float-left">Settings</div>
                                    <span class="float-right pull-right mt-1 height_25px width_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </a>
                            </li>
                            <li class="border-bottom mb-3">
                                <a class="btn btn-link btn-block clearfix border-0 p-0" href="/mynetwork/my-posts-activity">
                                    <div class="pull-left float-left">Posts & Activity</div>
                                    <span class="float-right pull-right mt-1 width_25px height_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </a>
                            </li>
                            <li class="border-bottom mb-3">
                                <a class="btn btn-link btn-block clearfix border-0 p-0" id="toggleSubscription">
                                    <div class="pull-left float-left">Subscription</div>
                                    <span class="float-right pull-right mt-1 width_25px height_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </a>
                                <div class="justify-content-center dropDown" id="subscriptionDropdown" style="display: none;">
                                    <ul>
                                        <a href="/billingDetails"><li>Overview</li></a>
                                        <a href="/payments"><li>Plans</li></a>
                                        <a href="/billingDetails"><li>Credit Card</li></a>
                                    </ul>
                                </div>
                            </li>
                            <li class="border-bottom mb-3">
                                <a class="btn btn-link btn-block clearfix border-0 p-0" id="logoutBtnMobile">
                                    <div class="pull-left float-left">Logout</div>
                                    <span class="float-right pull-right mt-1 height_25px width_25px">
                                        <svg role="img" class="rightArrowIcon" aria-label=" " focusable="false">
                                            <g><path d="M10,6L8.59,7.41,13.17,12,8.59,16.59,10,18l6-6Z" fill="rgba(33, 37, 41, 0.5)"></path></g>
                                        </svg>
                                    </span>
                                </a>
                            </li>
                            ` : ''}
                        </ul>
                    </div>
                </div>
            </div>
        </div>

        <div class="navbar-collapse" id="collapsibleNavbar">
            <div class='d-grid headerGrid'>
                <a class="navbar-brand navBrandMobile div_logo" href="/">
                    <img src="${isJobseeker ? 'assets/img/logo-white.svg' : 'assets/img/logo.svg'}" alt="Gradsiren Logo" class="logo" fetchpriority="high" />
                </a>
                
                <div class='nav-item gradSearchFormParent d-none d-lg-block'>
                    <form class='gradSearchForm' id="searchForm">
                        <label class='searchTypeLabel'>
                            <select id="searchType" class='searchLocation mainNavigator' aria-autocomplete="list" autocorrect="off" autocapitalize="off" autocomplete="off">
                                <option value="jobs">Jobs</option>
                                <option value="company">Companies</option>
                                <option value="internship">Internships</option>
                                <option value="advice">Advice</option>
                                <option value="people">People</option>
                            </select>
                            <span class="my-auto job-icon" id="searchIcon">
                                <i class="fa fa-briefcase" aria-hidden="true"></i>
                            </span>
                        </label>

                        <input type="hidden" name="" id="searchTypeHidden" class='searchTypeRepl' autocomplete="off">

                        <div class="input-group">
                            <label id="keywordLabel">
                                <div class="input-group-prepend">
                                    <i class="fa fa-search my-auto flex-center"></i>
                                </div>
                            </label>
                            <input type="text" id="keyword" class="form-control keyword fname" autocomplete="off" aria-label="Number" placeholder="Keyword or Title" title="" />
                        </div>

                        <div class="input-group" id="lastNameGroup" style="display: none;">
                            <input type="text" id="lastName" class="form-control keyword fname" aria-label="Number" placeholder="Last Name" title="" />
                        </div>

                        <div class="input-group" id="locationGroup">
                            <label>
                                <div class="input-group-prepend">
                                    <i class="fa fa-map-marker my-auto flex-center" id="locateMe"></i>
                                </div>
                            </label>
                            <input type="text" id="location" title="" class="form-control searchLocation" placeholder="Location" />
                        </div>

                        <div class="input-group-prepend searchic" id="searchSubmit">
                            <i class="fa fa-search my-auto flex-center"></i>
                        </div>
                    </form>
                </div>

                <div class='gradActionButtons ${!isJobseeker ? 'gradActMobile' : ''}'>
                    ${!isJobseeker ? `
                    <div class="d-none d-lg-block jobseekerLoginFocus">
                        <a id="loginBtn" class="user-login btn btn-primary" color='primary'>
                            <span>LOG IN</span>
                        </a>
                    </div>
                    <div class="gradSignup d-none d-lg-block">
                        <a id="signupBtn" class="user-register btn btn-outline-primary">
                            <span>SIGN UP</span>
                        </a>
                    </div>
                    ` : ''}
                </div>
            </div>
            
            <div class="d-flex">
                ${isJobseeker && role === 'jobseeker' ? `
                <div class='jsNavigation d-inline-flex'>
                    <div data-link="/feed">
                        <span class="material-icons">home</span>
                        <p class='my-0'>Home</p>
                    </div>
                    <div data-link="/mynetwork">
                        <span class="material-icons">group</span>
                        <p class='m-0 white_space_nowrap'>My Network</p>
                    </div>
                    <div data-link="/user-eportfolio?type=My Projects">
                        <span class="material-icons">folder_shared</span>
                        <p class='my-0'>ePortfolio</p>
                    </div>
                    <div data-link="/messages">
                        <span class="material-icons">chat</span>
                        <p class='m-0'>Messaging</p>
                    </div>
                    <div data-link="/jsnotifications/viewAll">
                        <div>
                            <span class="material-icons">notifications_active</span>
                        </div>
                        <p class='my-0'>Notifications</p>
                    </div>
                </div>
                ` : ''}
                
                <ul class='navbar-nav userSpecific ml-auto mr-2 align-self-center' ${role === 'jobseeker' ? 'style="display: flex;"' : ''}>
                    ${role === 'jobseeker' ? `
                    <li class="nav-item jsProfile-pic jsprofile-pic-desktop mt-2">
                        <div id="userToggle" class="pointer" style="width: 50px;">
                            <img draggable="false" class='img-fluid border-0 p-0' src="${user?.picture || 'assets/img/js-avatar.png'}" alt='User Logo'>
                            <p style="font-size: 13px; margin-top:1px; margin-left: 6px;" class="text-white">Me</p>
                        </div>
                    </li>
                    
                    <li class="border-left pointer ml-0 employerMatPanel align-self-center">
                        <div class="text-center" style="width: 60px; height: 50px; margin-left: 15px;" id="workToggle">
                            <img src="assets/img/icons/user white.png" style="width: 25px; height: 25px;margin-top: 6px;" fill="white" alt="Work">
                            <div style="font-size: 13px; margin-top:-1px;" class="text-white">Work</div>
                        </div>
                    </li>
                    ` : ''}
                </ul>
            </div>
        </div>
    </div>
</nav>

<div class="secondNav ${isJobseeker ? 'afterJsLoginSecondNav' : ''}">
    <div class="container dFB">
        <div class="d-grid justify-content-around">
            <div><a href="/find-jobs/all-jobs">Find Jobs</a></div>
            <div><a href="/explore-internships">Explore Internships</a></div>
            <div><a href="/explore-companies">Browse Companies</a></div>
            <div><a href="/career-advice">Career Advice</a></div>
        </div>
        ${!isJobseeker ? `
        <div class='countryEmp'>
            <button class="btn btn-success btn-freejob" data-link="/employers">
                Employers / Post Jobs Free
            </button>
        </div>
        ` : ''}
    </div>
</div>

<div class='alignmentSetter morePad'></div>

<!-- Mobile Search Form -->
<div class='gradSearchFormParentMob d-block d-lg-none mt-5 mb-4 px-3'>
    <form class='gradSearchForm' id="searchFormMobile">
        <label class='searchTypeLabel'>
            <select id="searchTypeMobile" class='searchLocation mainNavigator'>
                <option value="jobs">Jobs</option>
                <option value="company">Companies</option>
                <option value="internship">Internships</option>
                <option value="advice">Advice</option>
                <option value="people">People</option>
            </select>
            <span class="my-auto job-icon" id="searchIconMobile">
                <i class="fa fa-briefcase" aria-hidden="true"></i>
            </span>
        </label>

        <input type="hidden" name="" id="searchTypeHiddenMobile" class='searchTypeRepl'>

        <div class="input-group">
            <label id="keywordLabelMobile">
                <div class="input-group-prepend">
                    <i class="fa fa-search my-auto"></i>
                </div>
            </label>
            <input type="text" id="keywordMobile" class="form-control keyword" aria-label="Number" placeholder="Keyword or Title" title="" />
        </div>

        <div class="input-group" id="lastNameGroupMobile" style="display: none;">
            <input type="text" id="lastNameMobile" class="form-control keyword fname" aria-label="Number" placeholder="Last Name" title="" />
        </div>

        <div class="input-group" id="locationGroupMobile">
            <label class='spclLoc'>
                <div class="input-group-prepend">
                    <i class="fa fa-map-marker my-auto" id="locateMeMobile"></i>
                </div>
            </label>
            <input type="text" id="locationMobile" title="" class="form-control searchLocation" placeholder="Location" />
        </div>

        <button class="btn btn-success w-100" id="searchSubmitMobile">
            <i class='fa fa-search'></i>
        </button>
    </form>
</div>

<!-- User Dropdown Menu -->
${isJobseeker ? `
<div id="userMenuDropdown" class="userMenu" style="display: none; position: absolute; z-index: 9999;">
    <button class="mat-menu-item userHeight">
        <a href="/profile" class='pointer'>
            <p class="text-capitalize">${user?.name || user?.preferred_username || 'User'}</p>
            <p class='sub-title'>View Profile</p>
        </a>
    </button>
    <hr class="mt-0">
    <button class="logout-btn2" data-link="/employer">
        <a><p><b>Access Employer</b></p></a>
    </button>
    <hr>
    <button class="logout-btn3" id="subscriptionToggle">
        <a><p><b>Subscription</b></p></a>
    </button>
    <div id="subscriptionMenu" style="display: none;">
        <a href="/billingDetails"><strong>Overview</strong></a>
        <hr>
        <a href="/payments"><strong>Plans</strong></a>
        <hr>
        <a href="/billingDetails?invoices=true"><strong>Credit Card</strong></a>
    </div>
    <hr>
    <button id="logoutBtn" class="logout-btn">
        <a><p><b>Logout</b></p></a>
    </button>
</div>
` : ''}
`;
    this.bindEvents();
  }

  bindEvents() {
    // Login/Signup buttons
    this.querySelector('#loginBtn')?.addEventListener('click', login);
    this.querySelector('#signupBtn')?.addEventListener('click', login);
    this.querySelector('#loginBtnMobile')?.addEventListener('click', () => {
      this.closeMobileMenu();
      login();
    });
    this.querySelector('#signupBtnMobile')?.addEventListener('click', () => {
      this.closeMobileMenu();
      login();
    });
    
    // Logout buttons
    this.querySelector('#logoutBtn')?.addEventListener('click', logout);
    this.querySelector('#logoutBtnMobile')?.addEventListener('click', () => {
      this.closeMobileMenu();
      logout();
    });

    // Navigation links with data-link attribute
    this.querySelectorAll('[data-link]').forEach(el => {
      el.addEventListener('click', () => {
        const link = el.getAttribute('data-link');
        if (link) {
          this.closeMobileMenu();
          window.location.href = link;
        }
      });
    });

    // Mobile menu toggle
    const navToggle = this.querySelector('#navToggle');
    const mobileMenuModal = this.querySelector('#mobileMenuModal') as HTMLElement;
    const closeMobileMenu = this.querySelector('#closeMobileMenu');

    navToggle?.addEventListener('click', () => {
      if (mobileMenuModal) {
        mobileMenuModal.style.display = 'block';
      }
    });

    closeMobileMenu?.addEventListener('click', () => {
      this.closeMobileMenu();
    });

    // User dropdown menu
    const userToggle = this.querySelector('#userToggle');
    const userMenuDropdown = this.querySelector('#userMenuDropdown') as HTMLElement;

    userToggle?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (userMenuDropdown) {
        const isVisible = userMenuDropdown.style.display === 'block';
        userMenuDropdown.style.display = isVisible ? 'none' : 'block';
      }
    });

    // Subscription toggle
    const subscriptionToggle = this.querySelector('#subscriptionToggle');
    const subscriptionMenu = this.querySelector('#subscriptionMenu') as HTMLElement;
    
    subscriptionToggle?.addEventListener('click', (e) => {
      e.stopPropagation();
      if (subscriptionMenu) {
        const isVisible = subscriptionMenu.style.display === 'block';
        subscriptionMenu.style.display = isVisible ? 'none' : 'block';
      }
    });

    // Mobile subscription toggle
    const toggleSubscriptionMobile = this.querySelector('#toggleSubscription');
    const subscriptionDropdown = this.querySelector('#subscriptionDropdown') as HTMLElement;
    
    toggleSubscriptionMobile?.addEventListener('click', () => {
      if (subscriptionDropdown) {
        const isVisible = subscriptionDropdown.style.display === 'block';
        subscriptionDropdown.style.display = isVisible ? 'none' : 'block';
      }
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
      if (!this.contains(e.target as Node)) {
        if (userMenuDropdown) {
          userMenuDropdown.style.display = 'none';
        }
      }
    });

    // Search functionality - Desktop
    this.setupSearchForm('#searchForm', '#searchType', '#keyword', '#lastName', '#location', '#locationGroup', '#lastNameGroup', '#searchIcon', '#keywordLabel');
    
    // Search functionality - Mobile
    this.setupSearchForm('#searchFormMobile', '#searchTypeMobile', '#keywordMobile', '#lastNameMobile', '#locationMobile', '#locationGroupMobile', '#lastNameGroupMobile', '#searchIconMobile', '#keywordLabelMobile');

    // Search submit buttons
    this.querySelector('#searchSubmit')?.addEventListener('click', () => this.handleSearchSubmit(false));
    this.querySelector('#searchSubmitMobile')?.addEventListener('click', (e) => {
      e.preventDefault();
      this.handleSearchSubmit(true);
    });
  }

  setupSearchForm(formId: string, typeId: string, keywordId: string, lastNameId: string, locationId: string, locationGroupId: string, lastNameGroupId: string, iconId: string, labelId: string) {
    const searchForm = this.querySelector(formId) as HTMLFormElement;
    const searchType = this.querySelector(typeId) as HTMLSelectElement;
    const locationGroup = this.querySelector(locationGroupId) as HTMLElement;
    const lastNameGroup = this.querySelector(lastNameGroupId) as HTMLElement;
    const searchIcon = this.querySelector(iconId) as HTMLElement;
    const keywordInput = this.querySelector(keywordId) as HTMLInputElement;
    const keywordLabel = this.querySelector(labelId) as HTMLElement;

    searchType?.addEventListener('change', () => {
      const value = searchType.value;
      
      // Update icon based on search type
      if (searchIcon) {
        let iconClass = 'fa-briefcase';
        if (value === 'company') iconClass = 'fa-building';
        else if (value === 'internship') iconClass = 'fa-handshake-o';
        else if (value === 'advice') iconClass = 'fa-comments';
        else if (value === 'people') iconClass = 'fa-users';
        
        searchIcon.innerHTML = `<i class="fa ${iconClass}" aria-hidden="true"></i>`;
      }

      // Update placeholder
      if (keywordInput) {
        let placeholder = 'Keyword or Title';
        if (value === 'company') placeholder = 'Search Companies';
        else if (value === 'internship') placeholder = 'Search Internships';
        else if (value === 'advice') placeholder = 'Find Career Advice';
        else if (value === 'people') placeholder = 'First Name';
        
        keywordInput.placeholder = placeholder;
      }

      // Show/hide fields based on search type
      if (value === 'people') {
        if (locationGroup) locationGroup.style.display = 'none';
        if (lastNameGroup) lastNameGroup.style.display = 'flex';
        if (keywordLabel) keywordLabel.style.display = 'none';
      } else {
        if (lastNameGroup) lastNameGroup.style.display = 'none';
        if (keywordLabel) keywordLabel.style.display = 'block';
        
        if (value === 'jobs' || value === 'company' || value === 'internship') {
          if (locationGroup) locationGroup.style.display = 'flex';
        } else {
          if (locationGroup) locationGroup.style.display = 'none';
        }
      }
    });

    searchForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const isMobile = formId.includes('Mobile');
      this.handleSearchSubmit(isMobile);
    });
  }

  handleSearchSubmit(isMobile: boolean) {
    const suffix = isMobile ? 'Mobile' : '';
    const searchType = (this.querySelector(`#searchType${suffix}`) as HTMLSelectElement)?.value || 'jobs';
    const keyword = (this.querySelector(`#keyword${suffix}`) as HTMLInputElement)?.value || '';
    const lastName = (this.querySelector(`#lastName${suffix}`) as HTMLInputElement)?.value || '';
    const location = (this.querySelector(`#location${suffix}`) as HTMLInputElement)?.value || '';
    
    const params = new URLSearchParams();
    if (keyword) params.set('keyword', keyword);
    if (lastName && searchType === 'people') params.set('lastName', lastName);
    if (location && searchType !== 'people') params.set('location', location);
    
    let url = '';
    if (searchType === 'jobs') url = '/find-jobs/all-jobs';
    else if (searchType === 'company') url = '/explore-companies';
    else if (searchType === 'internship') url = '/explore-internships';
    else if (searchType === 'advice') url = '/career-advice';
    else if (searchType === 'people') url = '/search/people';
    
    window.location.href = `${url}?${params.toString()}`;
  }

  closeMobileMenu() {
    const mobileMenuModal = this.querySelector('#mobileMenuModal') as HTMLElement;
    if (mobileMenuModal) {
      mobileMenuModal.style.display = 'none';
    }
  }
}

customElements.define('shared-header', SharedHeader);