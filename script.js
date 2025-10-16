document.addEventListener('DOMContentLoaded', function () {
  var links = document.querySelectorAll('nav .nav-links a');
  for (let link of links) {
    link.addEventListener('click', function (e) {
      if (this.hash) {
        const target = document.querySelector(this.hash);
        if (target) {
          e.preventDefault();
          window.scrollTo({
            top: target.offsetTop - 20,
            behavior: 'smooth'
          });
        }
      }
    });
  }
});