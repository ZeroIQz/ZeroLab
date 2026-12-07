// Single source of truth for ZeroLab UI state
(function (app) {
  const LANG_KEY = 'zerolab_lang';

  function loadSavedLang() {
    try {
      return window.localStorage.getItem(LANG_KEY) === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  }

  const state = {
    lang: loadSavedLang(),
    previewMode: 'humanize',
    activeTag: 'C1',
    selectedServices: new Set(['writing', 'humanize', 'audit'])
  };

  function setLang(nextLang) {
    state.lang = nextLang === 'ar' ? 'ar' : 'en';
    try {
      window.localStorage.setItem(LANG_KEY, state.lang);
    } catch {
      // Storage unavailable in private/sandboxed contexts
    }
  }

  function setPreviewMode(mode) {
    state.previewMode = mode === 'review' ? 'review' : 'humanize';
  }

  function setActiveTag(tagId) {
    state.activeTag = tagId;
  }

  function toggleService(serviceId) {
    if (state.selectedServices.has(serviceId)) {
      state.selectedServices.delete(serviceId);
    } else {
      state.selectedServices.add(serviceId);
    }
  }

  app.store = { state, setLang, setPreviewMode, setActiveTag, toggleService };
})(window.ZeroLab = window.ZeroLab || {});
