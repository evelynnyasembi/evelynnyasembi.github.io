/* Return to the top on refresh */

if (performance.getEntriesByType("navigation")[0]?.type === "reload") {
    history.scrollRestoration = "manual";

    history.replaceState(
        history.state, "",
        location.pathname + location.search
    );

    window.addEventListener("load", () => {
        window.scrollTo({ top: 0, behavior: "instant" });
    });
}
