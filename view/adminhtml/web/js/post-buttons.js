/**
 * @package   Angeo_LlmsTxt
 * @copyright Copyright (c) Angeo
 * @license   MIT
 *
 * "Generate Now" / "Schedule (Async)" buttons. Each click POSTs to the
 * button's data-angeo-post-url with the form key, so Magento's CSRF check
 * applies.
 *
 * The buttons sit inside the system config form (#config-edit-form), and
 * nested forms are invalid HTML, so the POST form is built here and added
 * to <body>.
 *
 * Init (generate_button.phtml):
 *   data-mage-init='{"Angeo_LlmsTxt/js/post-buttons": {"formKey": "..."}}'
 */
define(['jquery'], function ($) {
    'use strict';

    /**
     * @param {Object} config
     * @param {HTMLElement} element
     */
    return function (config, element) {
        $(element).on('click', '[data-angeo-post-url]', function () {
            var $form = $('<form>', {
                method: 'POST',
                action: $(this).data('angeo-post-url'),
                style: 'display:none;'
            });

            $form.append($('<input>', {
                type: 'hidden',
                name: 'form_key',
                value: config.formKey
            }));
            $form.appendTo('body').trigger('submit');
        });
    };
});
