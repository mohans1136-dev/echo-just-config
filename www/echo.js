var exec = require('cordova/exec');

/**
 * Echo Plugin JavaScript Interface
 */
var Echo = {
    /**
     * Synchronous / Direct Echo
     * @param {string} phrase - String message to be echoed back
     * @param {function} successCallback - Callback on success
     * @param {function} errorCallback - Callback on error
     */
    echo: function (phrase, successCallback, errorCallback) {
        if (typeof phrase !== 'string' || phrase.trim() === '') {
            if (typeof errorCallback === 'function') {
                errorCallback('Expected a non-empty string argument.');
            }
            return;
        }
        exec(successCallback, errorCallback, 'Echo', 'echo', [phrase]);
    },

    /**
     * Async Thread Pool Echo returning a JSON payload
     * @param {string} phrase - String message to be echoed back
     * @param {function} successCallback - Callback returning JSON object
     * @param {function} errorCallback - Callback on error
     */
    echoAsync: function (phrase, successCallback, errorCallback) {
        if (typeof phrase !== 'string' || phrase.trim() === '') {
            if (typeof errorCallback === 'function') {
                errorCallback('Expected a non-empty string argument.');
            }
            return;
        }
        exec(successCallback, errorCallback, 'Echo', 'echoAsync', [phrase]);
    }
};

module.exports = Echo;
