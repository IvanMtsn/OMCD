<script setup>
import { ref } from 'vue';

const leftDrawerOpen = ref(false);
const rightDrawerOpen = ref(false);

const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value;
};

const update = ref(false); // Variable um zu erkennen, dass ein Update statt gefunden.

const doRegistration = async () => {
  try {
    const sw = await navigator.serviceWorker;
    if (!sw) {
      console.log('Service Worker not supported');
      return;
    }
    const registration = await sw.getRegistration();
    if (!registration) {
      console.log('registration failed!');
    } else {
      console.log('registration ok!');
    }
    registration.addEventListener('updatefound', () => (update.value = true));
    if (registration.waiting) {
      update.value = true;
    }
  } catch (e) {
    console.log('SW registration failed: ', e);
  }
};

doRegistration();
</script>

<template>
  <q-layout view="hHh lpR fFf">
    <q-header elevated class="bg-primary text-white" height-hint="98">
      <q-toolbar>
        <q-btn dense flat round icon="menu" @click="toggleLeftDrawer" />

        <q-toolbar-title class="title-wrap">
          <q-avatar square size="48px">
            <img src="images/icons/omcdLogo.svg" />
          </q-avatar>
          <div class="title-text">
            <div class="site-title">Official Marsian Criminal Database</div>
            <div class="site-sub">The definitive list of all criminals on Mars</div>
          </div>
        </q-toolbar-title>
      </q-toolbar>

      <q-tabs align="left">
        <q-route-tab to="/" label="Criminals" />
        <q-route-tab to="/about" label="About OMCD" />
      </q-tabs>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" side="left" bordered>
      <q-scroll-area class="fit">
        <q-list>
          <q-item clickable v-ripple to="/" @click="leftDrawerOpen = false">
            <q-item-section>
              <q-item-label class="site-title">Criminals</q-item-label>
            </q-item-section>
          </q-item>

          <q-item clickable v-ripple to="/about" @click="leftDrawerOpen = false">
            <q-item-section>
              <q-item-label class="site-title">About OMCD</q-item-label>
            </q-item-section>
          </q-item>
        </q-list>
      </q-scroll-area>
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700&family=Montserrat:wght@300;400;600&display=swap');

@font-face {
  font-family: 'MontserratLocal';
  src: url('/fonts/Montserrat/Montserrat-Regular.ttf') format('truetype');
}
body {
  font-family: 'Montserrat', 'MontserratLocal', system-ui, Arial, sans-serif;
}

.q-header.bg-primary {
  background: linear-gradient(90deg, var(--omcd-primary), #123a5a);
  color: white;
  padding: 6px 12px;
}
.title-wrap {
  display: flex;
  align-items: center;
  gap: 12px;
}
.site-title {
  font-family: 'Orbitron', sans-serif;
  font-weight: 600;
  font-size: clamp(0.95rem, 2.6vw, 1.05rem);
  line-height: 1.05;
  white-space: normal;
  overflow-wrap: break-word;
}
.site-sub {
  font-family: 'Orbitron', sans-serif;
  font-size: clamp(0.68rem, 2vw, 0.82rem);
  opacity: 0.9;
  margin-top: 5px;
}
.title-text {
  /* allow the text block to shrink inside the flex toolbar */
  min-width: 0;
}

@media (max-width: 600px) {
  .title-wrap q-avatar,
  .title-wrap .q-avatar {
    width: 40px;
    height: 40px;
  }
  .site-title {
    font-size: clamp(0.92rem, 6.5vw, 1rem);
  }
  .site-sub {
    font-size: clamp(0.62rem, 4.5vw, 0.78rem);
  }
}
.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.muted {
  color: #516475;
}
</style>
