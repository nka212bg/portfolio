<!-- POPUP FEEDBACK -->
<dialog modal ref="feedbackDialog" aria-label="<?= $t['feedback'] ?>">
    <form @submit.prevent="sendFeedback($event.target)" style="--middle: 1; display: grid; gap: 1.5rem; width: min(400px, 88vw); --pa: 1.5rem; border-radius: 12px; background-color: #3e3e3e; box-shadow: 0 2px 36px rgb(0 0 0 / 40%)">
        <button type="button" class="close-btn" @click="$refs.feedbackDialog.close()" aria-label="<?= $t['cancel'] ?>">&times;</button>

        <div style="display: grid; justify-items: center; text-align: center">
            <lib-iconify v-if="!loading" icon="tabler:message-circle" size="7rem" color="var(--secondary)" style="--float: 1"></lib-iconify>
            <lib-iconify v-else icon="tabler:loader-2" size="7rem" color="var(--secondary)" style="--spin: 1s"></lib-iconify>
            <h2 style="font-family: var(--font-family); font-size: 2.1rem; font-weight: 100"><?= $t['feedback'] ?></h2>
            <p style="font-size: 0.8rem; font-weight: 100; color: var(--gray-60)"><?= $t['feedbackPopupText'] ?></p>
        </div>

        <!-- honeypot: hidden from people, bots fill it in -->
        <input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position: absolute; left: -9999px">
        <label placeholder="<?= $t['email'] ?>...">
            <input type="email" name="email" placeholder="<?= $t['email'] ?>..." required autofocus>
        </label>
        <label placeholder="<?= $t['text'] ?>...">
            <textarea name="message" placeholder="<?= $t['text'] ?>..." required style="--auto-grow: 1"></textarea>
        </label>

        <div style="display: flex; justify-content: flex-end; gap: 10px">
            <button style="min-width: 100px; background-color: var(--primary)" :disabled="loading"><?= $t['send'] ?></button>
            <button type="button" style="min-width: 100px" @click="$refs.feedbackDialog.close()"><?= $t['cancel'] ?></button>
        </div>
    </form>
</dialog>
