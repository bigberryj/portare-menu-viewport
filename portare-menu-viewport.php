<?php
/**
 * Plugin Name: Portare Menu Viewport
 * Description: Keeps Blocksy desktop header flyout menus within the visible screen.
 * Version: 0.1.0
 * Requires PHP: 8.1
 * License: MIT
 */
declare(strict_types=1);
if (!defined('ABSPATH')) { exit; }
add_action('wp_enqueue_scripts', static function (): void {
    wp_enqueue_script('portare-menu-viewport', plugins_url('assets/menu-viewport.js', __FILE__), [], '0.1.0', true);
});
