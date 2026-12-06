// Single source of truth for ZeroLab UI state
(function (app) {
  const state = {
    lang: 'en',
    previewMode: 'humanize',
    activeTag: 'C1',
    selectedServices: new Set(['writing', 'humanize', 'audit'])
  };

  function setLang(nextLang) {
    state.lang = nextLang === 'ar' ? 'ar' : 'en';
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
