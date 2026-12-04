(() => {
  'use strict'

  const forms = document.querySelectorAll('.needs-validation')
  Array.from(forms).forEach(form => {
    form.addEventListener('submit', event => {
      if (!form.checkValidity()) {
        event.preventDefault()
        event.stopPropagation()
      }

      form.classList.add('was-validated')
    }, false)
  })
})()



//  rating

const ratingInputs = document.querySelectorAll(
        '.professional-rating input'
);
const ratingLabels = document.querySelectorAll(
        '.professional-rating label'
);
function updateStars(value) {
        ratingLabels.forEach((label, index) => {
            label.classList.toggle(
                'selected',
                index < value
            );
        });
    }
ratingInputs.forEach((input) => {
        input.addEventListener('change', () => {
            updateStars(Number(input.value));
        });
});
ratingLabels.forEach((label, index) => {
        label.addEventListener('mouseenter', () => {
            ratingLabels.forEach((star, starIndex) => {
                star.classList.toggle(
                    'hovered',
                    starIndex <= index
                );
            });
        });
label.addEventListener('mouseleave', () => {
            ratingLabels.forEach((star) => {
                star.classList.remove('hovered');
            });
        });
});





// map

