<!-- HEADER MENU -->
<header style="display: flex; align-items: center; justify-content: space-between; gap: 1rem; padding: 3vmin">
    <a href="/?lang=<?= $i18n["selectedLanguage"] ?>" style="display: flex; align-items: center; gap: 10px">
        <img src="/img/logo.svg" alt="logo" style="width: 42px; height: 42px">
        <span class="mobile-hide" style="font-size: 1.4rem; font-weight: 300; color: white"><?= $t['myName'] ?></span>
    </a>
    <nav style="display: flex; align-items: center; gap: 1.2rem; font-size: 18px">
        <a href="https://www.linkedin.com/in/metatronprime/" target="_blank" class="icon-link" style="color: var(--blue)" aria-label="LinkedIn"><lib-iconify icon="tabler:brand-linkedin" size="1.25em" color="currentColor"></lib-iconify></a>
        <a href="https://github.com/nka212bg" target="_blank" class="icon-link" style="color: white" aria-label="GitHub"><lib-iconify icon="tabler:brand-github" size="1.25em" color="currentColor"></lib-iconify></a>
        <a href="https://gitlab.com/nka212bg" target="_blank" class="icon-link" style="color: var(--orange)" aria-label="GitLab"><lib-iconify icon="tabler:brand-gitlab" size="1.25em" color="currentColor"></lib-iconify></a>
        <a href="/CV_Nikolay_Atanasov.pdf" target="_blank" class="icon-link" style="color: white; font-size: 14px" title="CV">CV</a>
        <button type="button" class="icon-link" style="color: var(--secondary); font-size: 20px; background: none; padding: 0" @click="$refs.feedbackDialog.showModal()" aria-label="<?= $t['feedback'] ?>"><lib-iconify icon="tabler:message-circle" size="1.25em" color="currentColor"></lib-iconify></button>
        <?php foreach ($i18n["availableLanguages"] as $lang) if ($lang != $i18n["selectedLanguage"]): ?>
            <a href="/?lang=<?= $lang ?>" class="icon-link" style="display: grid; place-items: center; width: 30px; height: 30px; border-radius: 99px; background: white; color: black; font-size: 12px; text-transform: uppercase"><?= $lang ?></a>
        <?php endif ?>
    </nav>

    <?php include 'components/popupFeedback.php' ?>
</header>
