window.addEventListener("load", function() {
    window.scrollTo(0,0);
}) 

history.scrollRestoration = "manual";

const numbers = document.querySelectorAll(".counter-number")

const observer = new IntersectionObserver(function(entries) {

    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            
            const target = Number(entry.target.dataset.target);
            let count = 0;

            const interval = setInterval(function() {
                count++
                entry.target.textContent = count;

                if (count >= target) {
                    clearInterval(interval);
                }
            }, 150);
            observer.unobserve(entry.target)
        }
    })
})

numbers.forEach(function(number) {
    observer.observe(number);
})