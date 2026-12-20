<?php
// /locales.json is the lib's i18n file ($lib.t() in the browser), read here too so the page text is in the HTML.
// The language: ?lang= or the lang cookie, like the lib; a key missing in a language falls back to "en", like $lib.t()
$locales = json_decode(file_get_contents(__DIR__ . '/../../locales.json'), true);
$availableLangs = array_keys($locales);
$selectedLang = $_GET['lang'] ?? $_COOKIE['lang'] ?? 'en';

$isLegal = in_array($selectedLang, $availableLangs);
!$isLegal && ($selectedLang = 'en');

if (!$isLegal || isset($_GET['lang']) || !isset($_COOKIE['lang'])) {
    setcookie('lang', $selectedLang, time() + (86400 * 30), "/"); // 86400 = 1 day
}

return [
    "language" => array_replace_recursive($locales['en'], $locales[$selectedLang]),
    "availableLanguages" => $availableLangs,
    "selectedLanguage" => $selectedLang
];
