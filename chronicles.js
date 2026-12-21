// Opens the collapsed act (and scrolls to the chapter) when the page is
// loaded with, or navigated to, a #hash such as #act-two or #tatooine-one.

function openFromHash() {

    if (!location.hash) return;

    const target = document.getElementById(
        decodeURIComponent(location.hash.slice(1))
    );

    if (!target) return;

    // Open the target itself (an act) and any act that contains it (a chapter)
    const act = target.closest("details");

    if (act) {
        act.open = true;
    }

    // Re-scroll now that the content is visible and the layout has settled
    requestAnimationFrame(() => target.scrollIntoView());

}

window.addEventListener("hashchange", openFromHash);
document.addEventListener("DOMContentLoaded", openFromHash);
