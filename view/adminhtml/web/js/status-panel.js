/**
 * @package   Angeo_LlmsTxt
 * @copyright Copyright (c) Angeo
 * @license   MIT
 *
 * Live status panel for generated files. Loads the status JSON and refreshes
 * it once a minute.
 *
 * Init (status_panel.phtml):
 *   data-mage-init='{"Angeo_LlmsTxt/js/status-panel": {"url": "...", "empty": "...", "loadFail": "..."}}'
 */
define(['jquery'], function ($) {
    'use strict';

    var POLL_INTERVAL = 60000;

    /**
     * @param {*} value
     * @return {String}
     */
    function escape(value) {
        return $('<div/>').text(value === null || value === undefined ? '' : String(value)).html();
    }

    /**
     * @param {*} bytes
     * @return {String}
     */
    function formatBytes(bytes) {
        var b = parseInt(bytes, 10) || 0;

        if (b >= 1048576) {
            return (b / 1048576).toFixed(1) + ' MB';
        }

        if (b >= 1024) {
            return (b / 1024).toFixed(1) + ' KB';
        }

        return b + ' B';
    }

    /**
     * @param {Object} it
     * @return {String}
     */
    function renderRow(it) {
        var color = it.status === 'success' ? '#1e8400' : it.status === 'failed' ? '#c00' : '#666',
            duration = parseFloat(it.duration_seconds) || 0,
            html = '<tr>' +
                '<td style="padding:6px;">' + escape(it.store_code) + '</td>' +
                '<td style="padding:6px;">' + escape(it.format) + '</td>' +
                '<td style="padding:6px; color:' + color + ';"><strong>' + escape(it.status) + '</strong></td>' +
                '<td style="padding:6px;">' + escape(it.last_success_iso || '—') + '</td>' +
                '<td style="padding:6px; text-align:right;">' + formatBytes(it.byte_size) + '</td>' +
                '<td style="padding:6px; text-align:right;">' + escape(it.item_count) + '</td>' +
                '<td style="padding:6px; text-align:right;">' + duration.toFixed(2) + 's</td>' +
                '</tr>';

        if (it.error_message) {
            html += '<tr><td colspan="7" style="padding:0 6px 8px; color:#c00; font-size:11px;">' +
                escape(it.error_message) + '</td></tr>';
        }

        return html;
    }

    /**
     * @param {Object} config
     * @param {HTMLElement} element
     */
    return function (config, element) {
        var $tbody = $(element).find('[data-role="rows"]');

        /**
         * @param {String} text
         * @param {String} color
         */
        function message(text, color) {
            $tbody.html('<tr><td colspan="7" style="padding:12px; text-align:center; color:' + color + ';">' +
                escape(text) + '</td></tr>');
        }

        /**
         * @param {Array} items
         */
        function render(items) {
            if (!items || !items.length) {
                message(config.empty, '#666');

                return;
            }

            $tbody.html(items.map(renderRow).join(''));
        }

        function load() {
            $.getJSON(config.url).done(function (data) {
                render(data && data.items || []);
            }).fail(function () {
                message(config.loadFail, '#c00');
            });
        }

        load();
        setInterval(load, POLL_INTERVAL);
    };
});
