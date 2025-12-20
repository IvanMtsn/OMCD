<script setup>
import { useOmcdStore } from '../stores/omcdStore';
import { ref } from 'vue';

// Für die lustige Formattierung ist prettier verantwortlich nehm ich an
const columns = [
  { name: 'img', label: 'Photo', field: 'img', align: 'center', sortable: false },
  { name: 'name', label: 'Name', field: 'name', align: 'left', sortable: true },
  { name: 'birthdate', label: 'Birthdate', field: 'birthdate', align: 'left', sortable: true },
  {
    name: 'crimeCategory',
    label: 'Category of Crime',
    field: 'crimeCategory',
    align: 'left',
    sortable: true,
  },
  {
    name: 'description',
    label: 'Description',
    field: 'description',
    align: 'left',
    sortable: false,
  },
  { name: 'voiceClip', label: 'Voice', field: 'voiceClip', align: 'center', sortable: false },
];

// Prototypdaten; bleiben bis ich endlich ein backend habe
const prototypeData = [
  {
    img: '/images/criminals/bubu.png',
    name: 'Max Bubu',
    birthdate: '15-03-1992',
    crimeCategory: 'Bank Robbery',
    description: 'Notorious for robbing 33 banks in the Vae region.',
    voiceClip: '/audio/bubu.mp3',
  },
  {
    img: '/images/criminals/orion.png',
    name: 'Rage Orion',
    birthdate: '08-08-1971',
    crimeCategory: 'Minor Crime',
    description: 'Known for regular jaywalking across martian streets.',
    voiceClip: '/audio/orion.mp3',
  },
  {
    img: '/images/criminals/beri.png',
    name: 'Eri Beri',
    birthdate: '01-02-2003',
    crimeCategory: 'Grand Theft Auto',
    description: 'Notorious for stealing lots of cars all across mars.',
    voiceClip: '/audio/beri.mp3',
  },
  {
    img: '/images/criminals/maxim.png',
    name: 'Sebastian Maxim',
    birthdate: '12-02-2000',
    crimeCategory: 'Drug Related Crime',
    description: 'Known for redistributing several drugs',
    voiceClip: '/audio/maxim.mp3',
  },
];

const omcdStore = useOmcdStore();

const selected = ref(null);

function openDialog(item) {
  selected.value = item;
}

function closeDialog() {
  selected.value = null;
}
</script>

<template>
  <div class="home-wrapper q-pa-md">
    <div class="header-row row justify-center q-mb-md bg-primary">
      <span class="text-h4 PageHeadTitle">CRIMINALS ON THE RUN</span>
    </div>

    <div class="cards-grid">
      <div
        class="card"
        v-for="(item, idx) in prototypeData"
        :key="idx"
        @click="openDialog(item)"
        role="button"
        tabindex="0"
      >
        <div class="card-media">
          <img :src="item.img" :alt="item.name" />
        </div>
        <div class="card-body bg-accent">
          <div class="card-title">{{ item.name }}</div>
          <div class="card-desc">{{ item.crimeCategory }}</div>
        </div>
      </div>
    </div>

    <div v-if="selected" class="dialog-overlay" @click.self="closeDialog">
      <div class="dialog bg-secondary">
        <button class="dialog-close" @click="closeDialog" aria-label="Close dialog">×</button>
        <div class="dialog-inner">
          <div class="dialog-media">
            <img :src="selected.img" :alt="selected.name" />
          </div>
          <div class="dialog-content">
            <div class="field"><strong>Name:</strong> {{ selected.name }}</div>
            <div class="field"><strong>Birthdate:</strong> {{ selected.birthdate }} dd/mm/yyyy</div>
            <div class="field"><strong>Category:</strong> {{ selected.crimeCategory }}</div>
            <div class="field"><strong>Description:</strong> {{ selected.description }}</div>
            <div class="field">
              <strong>Voice:</strong>
              <div v-if="selected.voiceClip">
                <audio :src="selected.voiceClip" controls preload="none"></audio>
              </div>
              <div v-else>—</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
body {
  background-color: #d5faff;
}
.home-wrapper {
  max-width: 1100px;
  margin: 0 auto;
}
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 16px;
}
.card {
  background: #fff;
  border: 1px solid #e0e0e0;
  overflow: hidden;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  transition: box-shadow 0.15s ease, transform 0.12s ease;
}
.card:focus,
.card:hover {
  transform: translateY(-4px);
  border: 0.3rem solid #00c1ea; /* Ich weiß noch nicht wie man das "rumjittern" beim hovern löst*/
}
.card-media img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  display: block;
}
.card-body {
  padding: 12px;
}
.card-title {
  font-family: 'Orbitron', sans-serif;
  font-weight: 600;
  font-size: medium;
  margin-bottom: 6px;
  color: white;
}
.PageHeadTitle {
  font-family: 'Orbitron', sans-serif;
  font-weight: 900;
  letter-spacing: 1.3px;
  text-align: center;
  color: white;
  padding: 0.5rem;
}
.card-desc {
  font-family: 'Orbitron', sans-serif;
  letter-spacing: 1.2px;
  color: #dddddd;
  font-size: 0.95rem;
}

.dialog-overlay {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.45);
  z-index: 1000;
  padding: 20px;
}
.dialog {
  background: #fff;
  max-width: 900px;
  width: 100%;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.25);
  position: relative;
  overflow: hidden;
}
.dialog-close {
  position: absolute;
  top: 8px;
  right: 10px;
  border: none;
  background: transparent;
  font-size: 22px;
  cursor: pointer;
}
.dialog-inner {
  display: flex;
  flex-direction: row;
  gap: 16px;
  padding: 18px;
}
.dialog-media img {
  width: 260px;
  height: 260px;
  object-fit: cover;
}
.dialog-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 10px;
  justify-content: flex-start;
}
.field strong {
  font-family: 'Orbitron', sans-serif;
  width: 110px;
  display: inline-block;
}

@media (max-width: 600px) {
  .cards-grid {
    grid-template-columns: 1fr;
  }
  .dialog-inner {
    flex-direction: column;
    align-items: center;
  }
  .dialog-media img {
    width: 100%;
    height: auto;
    max-height: 300px;
  }
}
</style>
