/*
 * Case-insensitive matching helpers for the items search form.
 *
 * Loaded before itemslist.js in the browser (exposes window.ItemsSearch) and
 * importable from Node for tests.
 */
(function (root, factory) {
    if (typeof module === 'object' && module.exports) {
        module.exports = factory();
    } else {
        root.ItemsSearch = factory();
    }
})(typeof self !== 'undefined' ? self : this, function () {
    // Item classes are lowercase with spaces replaced by underscores
    // (e.g. "canned meat" -> class "canned_meat").
    function normalizeQuery(value) {
        return String(value == null ? '' : value)
            .toLowerCase()
            .replace(/ /g, '_');
    }

    function matches(className, value) {
        var query = normalizeQuery(value);

        if (query === '') {
            return false;
        }

        return String(className == null ? '' : className)
            .toLowerCase()
            .indexOf(query) !== -1;
    }

    return {
        normalizeQuery: normalizeQuery,
        matches: matches
    };
});
