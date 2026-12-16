(function () {
  "use strict";
  var finalState = null;
  var originalRenderExams = renderExams;
  renderExams = function () {
    originalRenderExams();
    var container = document.getElementById("examQuestions");
    if (container) {
      container.insertAdjacentHTML("beforebegin",
        '<div class="exam-card" style="margin-top:14px"><h3>Avaliação final do curso</h3>' +
        '<p>20 questões selecionadas ao longo das 48 aulas. Para o certificado, é necessário alcançar pelo menos 70% e concluir todas as aulas.</p>' +
        '<button class="btn btn-dark" type="button" onclick="startHebrewFinalExam()">Iniciar avaliação final</button>' +
        (state.quizScores.final ? '<p><strong>Última nota: ' + state.quizScores.final.score + '/' + state.quizScores.final.total + ' (' + state.quizScores.final.percentage + '%)</strong></p>' : '') +
        '</div>');
    }
  };
  function sampleQuestions() {
    return Array.from({ length: 20 }, function (_value, i) {
      return lessons[Math.floor(i * lessons.length / 20)];
    });
  }
  window.startHebrewFinalExam = function () {
    var sample = sampleQuestions();
    finalState = { sample: sample, answers: {} };
    var el = document.getElementById("examQuestions");
    el.innerHTML = '<div class="card"><div class="eyebrow">Avaliação final</div><h2 style="color:var(--navy);margin:5px 0 15px">Consolidação do Hebraico Bíblico</h2>' +
      sample.map(function (lesson, i) {
        return '<div class="exam-q"><strong>' + (i + 1) + '. ' + lesson.q + '</strong>' +
          lesson.o.map(function (option, j) {
            return '<label class="option"><input type="radio" name="hebrewFinal' + i + '" value="' + j + '" onchange="window.hebrewFinalAnswer(' + i + ',' + j + ')"><span>' + option + '</span></label>';
          }).join("") + '</div>';
      }).join("") +
      '<button class="btn btn-primary" type="button" onclick="finishHebrewFinalExam()">Finalizar avaliação</button><div id="hebrewFinalResult"></div></div>';
    el.scrollIntoView({ behavior: "smooth" });
  };
  window.hebrewFinalAnswer = function (index, value) {
    if (finalState) finalState.answers[index] = value;
  };
  window.finishHebrewFinalExam = function () {
    if (!finalState) return;
    if (Object.keys(finalState.answers).length !== finalState.sample.length) {
      toast("Responda todas as questões para finalizar.");
      return;
    }
    var score = finalState.sample.filter(function (lesson, i) { return finalState.answers[i] === lesson.a; }).length;
    var percentage = Math.round(score / finalState.sample.length * 100);
    state.quizCount += 1;
    state.quizScores.final = { score: score, total: finalState.sample.length, percentage: percentage, completedAt: new Date().toISOString() };
    state.certificateScore = percentage;
    save();
    updateDashboard();
    document.getElementById("hebrewFinalResult").innerHTML =
      '<div class="feedback ' + (percentage >= 70 ? "good" : "bad") + '"><strong>Resultado: ' + score + '/' + finalState.sample.length + ' (' + percentage + '%).</strong><br>' +
      (percentage >= 70 ? "Aprovado na avaliação final! Se todas as aulas estiverem concluídas, você poderá emitir o certificado." : "Revise os conteúdos e tente novamente. A meta para aprovação é 70%.") + '</div>';
    finalState = null;
  };
  renderExams();
})();