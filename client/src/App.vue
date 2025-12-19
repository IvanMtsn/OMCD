<script setup>
import { ref } from 'vue';

const leftDrawerOpen = ref(false);
const rightDrawerOpen = ref(false);

const toggleLeftDrawer = () => {
  leftDrawerOpen.value = !leftDrawerOpen.value;
};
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
      <!-- drawer content -->
    </q-drawer>

    <q-drawer v-model="rightDrawerOpen" side="right" bordered>
      <!-- drawer content -->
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
  background: var(--omcd-bg);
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
  font-size: 1.05rem;
  line-height: 1;
}
.site-sub {
  font-size: 0.72rem;
  opacity: 0.85;
  margin-top: 2px;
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
