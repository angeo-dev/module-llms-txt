<?php
/**
 * @package   Angeo_LlmsTxt
 * @copyright Copyright (c) Angeo
 * @license   MIT
 */
declare(strict_types=1);

namespace Angeo\LlmsTxt\Block\Adminhtml\System\Config;

use Magento\Config\Block\System\Config\Form\Field;
use Magento\Framework\Data\Form\Element\AbstractElement;

/**
 * Renders the "Generate Now" + "Schedule (Async)" buttons inside the system config form.
 *
 * Both buttons submit POST requests with the form_key so Magento's standard CSRF
 * checks apply. The form key is provided by the parent {@see \Magento\Backend\Block\Template}
 * — no extra injection needed; we just expose it via getFormKey() which is already
 * defined on the parent and passed to view/adminhtml/web/js/post-buttons.js
 * through data-mage-init.
 *
 * @since 3.0.0
 */
class GenerateButton extends Field
{
    /** @var string */
    protected $_template = 'Angeo_LlmsTxt::system/config/generate_button.phtml';

    protected function _getElementHtml(AbstractElement $element): string
    {
        return $this->toHtml();
    }

    public function getGenerateNowUrl(): string
    {
        return $this->getUrl('angeo_llms/generate/index');
    }

    public function getScheduleUrl(): string
    {
        return $this->getUrl('angeo_llms/generate/schedule');
    }

    /**
     * Value for data-mage-init: the post-buttons JS component and its config.
     *
     * @since 5.2.1
     */
    public function getMageInitJson(): string
    {
        return json_encode([
            'Angeo_LlmsTxt/js/post-buttons' => [
                'formKey' => $this->getFormKey(),
            ],
        ], JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES);
    }
}