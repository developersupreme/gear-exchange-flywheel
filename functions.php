<?php
/**
 * Flywheel functions and definitions.
 *
 * @link https://developer.wordpress.org/themes/basics/theme-functions/
 *
 * @package Flywheel
 */

/**
 * Custom Functions
 */
require get_template_directory() . '/inc/custom-functions.php';

/**
 * ACF Block Registration
 */
require get_template_directory() . '/inc/theme-setup.php';

/**
 * ACF Block Registration
 */
require get_template_directory() . '/blocks/register-blocks.php';

/**
 * Custom template tags for this theme.
 */
require get_template_directory() . '/inc/template-tags.php';

/**
 * Custom functions that act independently of the theme templates.
 */
require get_template_directory() . '/inc/extras.php';

/**
 * Load styles and scripts.
 */
require get_template_directory() . '/inc/scripts.php';

/**
 * Load custom ACF features.
 */
require get_template_directory() . '/inc/acf.php';

/**
 * Load custom ACF search functionality.
 */
require get_template_directory() . '/inc/acf-search.php';

/**
 * Register Custom Nav Walker for Bootstrap
 */
require get_template_directory() . '/inc/class-wp-bootstrap-navwalker.php';

/**
 * Load custom filters and hooks.
 */
require get_template_directory() . '/inc/hooks.php';

/**
 * Load custom queries.
 */
require get_template_directory() . '/inc/queries.php';

/**
 * Customizer additions.
 */
require get_template_directory() . '/inc/customizer/customizer.php';

/**
 * Load shortcodes
 */
require get_template_directory() . '/inc/shortcodes.php';


ini_set('display_errors','Off');
ini_set('error_reporting', E_ALL );
define('WP_DEBUG_DISPLAY', false);


function mfnch_enqueue_styles() {
    wp_enqueue_style('custom-style', get_stylesheet_directory_uri() . '/custom-style.css');
    wp_enqueue_style('cms-style', get_stylesheet_directory_uri() . '/cms-style.css');
    wp_enqueue_style('formstyle', get_stylesheet_directory_uri() . '/css/form.css');
    wp_enqueue_script('custom', get_stylesheet_directory_uri() . '/custom.js');

}
add_action('wp_enqueue_scripts', 'mfnch_enqueue_styles', 1001);

// Enqueue assets for gear exchange files
function enqueue_gear_exchange_app(){
    wp_enqueue_script('gear-exchange-runtime', get_template_directory_uri() . '/gear-exchange/runtime.js', [], null, true);
    wp_enqueue_script('gear-exchange-polyfills', get_template_directory_uri() . '/gear-exchange/polyfills.js', [], null, true);
    wp_enqueue_script('gear-exchange-main', get_template_directory_uri() . '/gear-exchange/main.js', [], null, true);

    wp_enqueue_style('angular-app-styles', get_template_directory_uri() . '/gear-exchange/styles.css');
}
add_action('wp_enqueue_scripts', 'enqueue_gear_exchange_app');



function enable_blank_template($post_templates, $theme, $post, $post_type) {
    // Add your custom template file to the array
    $post_templates['new_blank_template.php'] = 'new_blank_template';

    // Return the modified list of templates
    return $post_templates;
}
add_filter('theme_page_templates', 'enable_blank_template', 10, 4);





function wpb_add_google_fonts() {
    wp_enqueue_style('wpb-google-fonts', 'https://fonts.googleapis.com/css2?family=Inter:wght@500&display=swap');
}

add_action('wp_enqueue_scripts', 'wpb_add_google_fonts');

function my_bb_custom_fonts($system_fonts) {
    $system_fonts['Inter'] = array(
        'fallback' => 'Inter, sans-serif', // You need to wrap 'Inter, sans-serif' in single quotes
        'weights'  => array('500'),
    );
    return $system_fonts;
}
add_filter('fl_theme_system_fonts', 'my_bb_custom_fonts');
add_filter('fl_builder_font_families_system', 'my_bb_custom_fonts');

add_action('wp_head', 'add_css_head');
function add_css_head() {
if ( is_page( 'rsna-2023' ) || is_page( 'rsna-2023' ) ) {
?>
  <style>
	  .navbar {
         display:none

       }
	  .top {
         display:none

       }
	   .bottom {
         display:none

       }
  </style>
 <?php
 } 
}

?>


<?php

function custom_ninja_forms_submission_to_pardot($form_data) {
    $pardot_url = 'http://www2.flywheel.io/l/840043/2024-02-01/2b6wxw';
    // Consolidate keys into a single array for easier management
    $fieldKeys = array(
        'organization_type' => 'Organization Type',
        'name' => 'Name',
        'company_name' => 'Company',
        'email_address' => 'email'
    );
    // Arrays for dynamic fields based on keys
    $dynamicFields = array(
        'Share' => array("share_exchange"),
        'Data In' => array("exchange","discovery"),
        'Curate' => array("custom_auth","reader_studies","core","audit_readliness"),
        'AI/ML BUILD' => array("azure_ml_studio","nvaie", "jupyter_nb"),
        'Use Cases' => array("enterprise_fair_data_management","ai_and_personalized_medicine_initiatives","core_facility_imaging_research","consortia_and_multi-center_collaboration","medical_ai_product_development","rwe_and_clinical_trial_collaborations","image_augmented_patient_registry","optimize_care_and_clinical_workflows","imaging-based_ai_development","imaging_research"),
    );
    $pardot_data = array_fill_keys(array_merge(array_values($fieldKeys), array_keys($dynamicFields)), '');
    //Loop through the form data to assign values
    foreach ($form_data['fields'] as $field) {
        $key = $field['key'];
        $value = $field['value'];

        // Direct field mapping
        if (isset($fieldKeys[$key])) {
            $pardot_data[$fieldKeys[$key]] = $value;
        }
        // Dynamic fields based on presence in specific arrays
        foreach ($dynamicFields as $pardotKey => $keys) {
            if (in_array($key, $keys) && $value == '1') {
                $pardot_data[$pardotKey] .= (empty($pardot_data[$pardotKey]) ? '' : ', ') . html_entity_decode($field['label']);
            }
        }
    }
    // Setup and execute curl request to Pardot
    $ch = curl_init($pardot_url);
    curl_setopt_array($ch, [
        CURLOPT_POST => true,
        CURLOPT_POSTFIELDS => http_build_query($pardot_data),
        CURLOPT_RETURNTRANSFER => true,
    ]);
    $response = curl_exec($ch);
    curl_close($ch);
}

// Hook into Ninja Forms submission
add_action('ninja_forms_after_submission', 'custom_ninja_forms_submission_to_pardot');

?>












