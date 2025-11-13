function calcProgress() {
  const lifts = [
    {id:'supino', w:['s1w1','s1w2','s1w3','s1w4']},
    {id:'agachamento', w:['sq1','sq2','sq3','sq4']},
    {id:'terra', w:['dl1','dl2','dl3','dl4']}
  ];

  const perc = [0.7, 0.75, 0.8, 0.65];

  lifts.forEach(l => {
    const oneRm = parseFloat(document.getElementById(l.id + '1rm').value) || 0;
    l.w.forEach((cell, i) => {
      document.getElementById(cell).textContent = (oneRm * perc[i]).toFixed(1) + ' kg';
    });
  });
}

document.querySelectorAll('input[type=number]').forEach(el => {
  el.addEventListener('input', calcProgress);
});

window.addEventListener('DOMContentLoaded', calcProgress);
