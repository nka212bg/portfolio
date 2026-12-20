<?php
require 'components/header.php';
require 'components/headerMenu.php';
?>

<main>
    <!-- HERO -->
    <section style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2rem; min-height: calc(100svh - 300px); padding-inline: 7%; text-align: center">
        <img src="/img/avatar.png" alt="Nik Atanasov logo" style="width: clamp(100px, 20vmin, 160px); height: clamp(100px, 20vmin, 160px); object-fit: contain">
        <div>
            <h1 style="font-family: var(--font-family); font-size: clamp(1rem, 7vmin, 2rem); font-weight: 100; --mb: 0.3rem"><?= $t['myName'] ?> – <?= $t['jobTitle'] ?></h1>
            <p style="max-width: 640px; --mx: auto; font-size: clamp(0.85rem, 3vmin, 1rem); font-weight: 100; text-shadow: 0 4px 4px black"><?= $t['description'] ?></p>
        </div>
    </section>

    <!-- ITEMS -->
    <section style="position: relative; --px: max(5%, 1rem); --pt: 2.5rem; --pb: 4rem">
        <!-- <template>: a bound <lib-iconify> parsed straight into the page would load its default icon before petite-vue sets :icon -->
        <template v-if="filterTag">
            <button type="button" @click="filterBy(null)" style="position: absolute; top: 0; display: flex; align-items: center; gap: 0.5rem; background: none; padding: 0; color: white; font-size: 12px">
                <lib-iconify :icon="tags[filterTag].icon" :color="tags[filterTag].color" size="14px"></lib-iconify>
                <?= $t['filteredBy'] ?> {{ filterTag }} <span style="font-size: 18px; font-weight: 300">&times;</span>
            </button>
        </template>

        <!-- rendered here (not v-for) so crawlers see the projects; petite-vue only adds the filter and the clicks -->
        <lib-masonry gap="20" min-width="340">
            <?php foreach ($items as $i => $item): ?>
                <article v-show="matches(items[<?= $i ?>])" style="position: relative; overflow: hidden; border-radius: 10px; background: #232527; box-shadow: 0 7px 16px rgb(0 0 0 / 25%); padding: 4px;">
                    <img src="<?= $item['img'] ?>" alt="<?= htmlspecialchars(strip_tags($item['title'] ?? $item['category']), ENT_QUOTES, 'UTF-8', false) ?>" loading="lazy" @click="openItem(<?= $i ?>)" style="display: block; width: 100%; min-height: 200px; cursor: pointer">

                    <div style="display: grid; gap: 0.8rem; --pa: 0.8rem<?= empty($item['title']) && empty($item['description']) ? '; position: absolute; bottom: 0; inset-inline: 0' : '' ?>">
                        <?php if (!empty($item['title'])): ?>
                            <h2 style="font-size: 1.1rem; color: var(--gray-80)"><?= $item['title'] ?></h2>
                        <?php endif ?>
                        <?php if (!empty($item['description'])): ?>
                            <p style="font-size: 0.8rem; line-height: 1.2rem; color: var(--gray-60)"><?= $item['description'] ?></p>
                        <?php endif ?>
                        <div style="display: flex; align-items: center; justify-content: space-between">
                            <span @click="filterBy('<?= $item['category'] ?>')" style="font-size: 1.1rem; font-weight: 100; color: white; text-shadow: 0 2px 3px black; cursor: pointer"><?= $item['category'] ?></span>
                            <div style="display: flex; gap: 0.3rem; margin-left: auto">
                                <?php foreach ($item['tags'] ?? [] as $tag): ?>
                                    <span class="tag" title="<?= $tag ?>" @click="filterBy('<?= $tag ?>')"><lib-iconify icon="<?= $tags[$tag]['icon'] ?>" color="<?= $tags[$tag]['color'] ?>" size="16px"></lib-iconify></span>
                                <?php endforeach ?>
                            </div>
                        </div>
                    </div>
                </article>
            <?php endforeach ?>
        </lib-masonry>
    </section>

    <!-- ITEM VIEWER -->
    <dialog modal ref="itemDialog" @keydown.arrow-left="changeItem(-1)" @keydown.arrow-right="changeItem(1)" aria-label="Project">
        <div v-if="selected" style="--middle: 1; max-width: 90vw; border-radius: 12px; overflow: hidden; background: #3e3e3e; box-shadow: 0 2px 36px rgb(0 0 0 / 40%)">
            <img :src="selected.img" :alt="selected.title || selected.category" style="display: block; max-width: 90vw; max-height: 90svh; min-height: min(500px, 90svh)">

            <div style="position: absolute; inset: 0 0 auto; display: grid; gap: 1rem; --pa: 1rem; --pr: 60px; --pb: 4rem; background-image: linear-gradient(to top, transparent, rgb(0 0 0 / 0.9))">
                <div v-if="selected.title || selected.category" v-html="[selected.title, selected.category].filter(Boolean).join(' | ')" style="font-size: 1.1rem; font-weight: bold; color: var(--gray-90)"></div>
                <div v-if="selected.description" v-html="selected.description" style="max-width: 800px; font-size: 0.8rem; color: var(--gray-95)"></div>
                <div style="display: flex; gap: 0.3rem">
                    <template v-for="tag in selected.tags || []">
                        <span class="tag" :title="tag" style="background: rgb(64 64 64 / 72%); cursor: default"><lib-iconify :icon="tags[tag].icon" :color="tags[tag].color" size="18px"></lib-iconify></span>
                    </template>
                </div>
            </div>

            <button type="button" class="close-btn" @click="$refs.itemDialog.close()" aria-label="Close">&times;</button>
        </div>

        <button type="button" class="nav-arrow" style="left: 1.5rem" @click="changeItem(-1)" aria-label="Previous"><lib-iconify icon="tabler:chevron-left" size="1.25em" color="currentColor"></lib-iconify></button>
        <button type="button" class="nav-arrow" style="right: 1.5rem" @click="changeItem(1)" aria-label="Next"><lib-iconify icon="tabler:chevron-right" size="1.25em" color="currentColor"></lib-iconify></button>
    </dialog>
</main>

<?php require 'components/footer.php' ?>
