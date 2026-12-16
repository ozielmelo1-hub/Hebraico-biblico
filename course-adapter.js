(function () {
  "use strict";
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function mergeScores(localScores, remoteScores) {
    var merged = Object.assign({}, remoteScores || {});
    Object.keys(localScores || {}).forEach(function (key) {
      var a = localScores[key], b = merged[key];
      var at = a && a.completedAt ? new Date(a.completedAt).getTime() : 0;
      var bt = b && b.completedAt ? new Date(b.completedAt).getTime() : 0;
      if (!b || at >= bt) merged[key] = a;
    });
    return merged;
  }
  window.COURSE_CONFIG = { id: "hebraico-biblico", title: "Hebraico Bíblico — do básico ao avançado", totalItems: 48 };
  window.courseAdapter = {
    emptyState: function () { return { completed: [], quizCount: 0, quizScores: {}, lastLesson: 1, certificateScore: 0 }; },
    getState: function () { return clone(state); },
    mergeStates: function (local, remote) {
      var quizScores = mergeScores(local.quizScores, remote.quizScores);
      return {
        completed: Array.from(new Set((local.completed || []).concat(remote.completed || []).map(Number))).sort(function (a, b) { return a - b; }),
        quizCount: Math.max(Number(local.quizCount || 0), Number(remote.quizCount || 0)),
        quizScores: quizScores,
        lastLesson: Number(local.lastLesson || remote.lastLesson || 1),
        certificateScore: Number(quizScores.final && quizScores.final.percentage || local.certificateScore || remote.certificateScore || 0)
      };
    },
    setState: function (next) {
      state = Object.assign({}, state, next, {
        completed: Array.from(new Set((next.completed || []).map(Number))).sort(function (a, b) { return a - b; }),
        quizScores: next.quizScores || {},
        certificateScore: Number(next.certificateScore || (next.quizScores && next.quizScores.final && next.quizScores.final.percentage) || 0)
      });
      currentLesson = Number(state.lastLesson || 1);
      save();
      updateDashboard();
      renderLessonList();
      renderLessonPanel();
    },
    getCompletedCount: function () { return state.completed.length; },
    getCertificateScore: function () { return Number(state.certificateScore || (state.quizScores.final && state.quizScores.final.percentage) || 0); }
  };
})();