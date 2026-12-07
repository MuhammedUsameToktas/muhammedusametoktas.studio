/**
 * MUT CONSOLE OS - Reactive State Management
 */

class StateManager {
  constructor() {
    this.state = {
      currentScreen: 'STANDBY', // 'STANDBY' | 'STARTUP' | 'PROFILE_SELECT' | 'DASHBOARD'
      activeTab: 'games', // 'games' | 'media' | 'library' | 'trophies' | 'community' | 'profile' | 'settings'
      activeProjectIndex: 0,
      activeHubProjectId: null,
      isControlCenterOpen: false,
      libraryCategory: 'All',
      librarySearchQuery: '',
      libraryViewMode: 'grid', // 'grid' | 'list'
      reducedMotion: localStorage.getItem('mut_reduced_motion') === 'true'
    };

    this.listeners = new Set();
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  notify(changeType) {
    this.listeners.forEach((listener) => listener(this.state, changeType));
  }

  setScreen(newScreen) {
    if (this.state.currentScreen === newScreen) return;
    this.state.currentScreen = newScreen;
    this.notify('screen');
  }

  setTab(newTab) {
    if (this.state.activeTab === newTab) return;
    this.state.activeTab = newTab;
    this.notify('tab');
  }

  setActiveProjectIndex(index) {
    if (this.state.activeProjectIndex === index) return;
    this.state.activeProjectIndex = index;
    this.notify('carousel');
  }

  openProjectHub(projectId) {
    this.state.activeHubProjectId = projectId;
    this.notify('hub_open');
  }

  closeProjectHub() {
    if (!this.state.activeHubProjectId) return;
    this.state.activeHubProjectId = null;
    this.notify('hub_close');
  }

  toggleControlCenter(forceState) {
    const target = typeof forceState === 'boolean' ? forceState : !this.state.isControlCenterOpen;
    this.state.isControlCenterOpen = target;
    this.notify('control_center');
  }

  setLibraryCategory(cat) {
    this.state.libraryCategory = cat;
    this.notify('library');
  }

  setLibrarySearch(query) {
    this.state.librarySearchQuery = query;
    this.notify('library');
  }

  setLibraryViewMode(mode) {
    this.state.libraryViewMode = mode;
    this.notify('library');
  }

  setReducedMotion(enabled) {
    this.state.reducedMotion = enabled;
    localStorage.setItem('mut_reduced_motion', String(enabled));
    this.notify('settings');
  }
}

export const stateManager = new StateManager();
