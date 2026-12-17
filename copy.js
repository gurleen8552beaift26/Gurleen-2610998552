document.querySelectorAll('button[data-t]').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var code = document.getElementById(btn.dataset.t);
    var select = function () {
      getSelection().selectAllChildren(code);
      btn.textContent = 'Selected: press Ctrl+C';
    };
    if (!navigator.clipboard) return select();
    navigator.clipboard.writeText(code.textContent).then(function () {
      btn.textContent = 'Copied';
    }, select);
  });
});
