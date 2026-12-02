<?php
/**
 * @package   Angeo_LlmsTxt
 * @copyright Copyright (c) Angeo
 * @license   MIT
 */
declare(strict_types=1);

namespace Angeo\LlmsTxt\Block\Adminhtml\System\Config;

use Magento\Backend\Block\Template\Context;
use Magento\Config\Block\System\Config\Form\Field;
use Magento\Framework\Data\Form\Element\AbstractElement;

/**
 * Renders a live-updating status panel in the system config form that shows
 * per-store / per-format generation status (last success, file size, errors).
 *
 * The panel polls /angeo_llms/status/index once per minute. The script is
 * view/adminhtml/web/js/status-panel.js, started via data-mage-init.
 *
 * @since 3.0.0
 */
class StatusPanel extends Field
{
    /** @var string */
    protected $_template = 'Angeo_LlmsTxt::system/config/status_panel.phtml';

    public function __construct(
        Context $context,
        array $data = []
    ) {
        parent::__construct($context, $data);
    }

    protected function _getElementHtml(AbstractElement $element): string
    {
        return $this->toHtml();
    }

    public function getStatusUrl(): string
    {
        return $this->getUrl('angeo_llms/status/index');
    }

    /**
     * Value for data-mage-init: the status-panel JS component and its config.
     *
     * @since 5.2.1
     */
    public function getMageInitJson(): string
    {
        return json_encode([
            'Angeo_LlmsTxt/js/status-panel' => [
                'url'      => $this->getStatusUrl(),
                'empty'    => (string) __('No generations recorded yet.'),
                'loadFail' => (string) __('Could not load status.'),
            ],
        ], JSON_THROW_ON_ERROR | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    }

    /**
     * External free-scan URL shown as the panel's next-step CTA.
     *
     * @since 3.3.0
     */
    public function getScanUrl(): string
    {
        return 'https://angeo.dev/scan?utm_source=magento-admin&utm_medium=status-panel';
    }

    /**
     * @since 3.3.0
     */
    public function getSupportEmail(): string
    {
        return 'support@angeo.dev';
    }

    /**
     * Returning '' makes the row span the full width without the standard label.
     */
    protected function _renderScopeLabel(AbstractElement $element): string
    {
        return '';
    }
}
