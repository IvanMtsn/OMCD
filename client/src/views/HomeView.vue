<script setup>
import { useOmcdStore } from '../stores/omcdStore';
import { ref, reactive, onBeforeUnmount, nextTick } from 'vue';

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

const items = ref(prototypeData.slice());

const selected = ref(null);

function openDialog(item) {
  selected.value = item;
  setDialogTopOffset();
  window.addEventListener('resize', resizeHandler);
}

function closeDialog() {
  selected.value = null;
  window.removeEventListener('resize', resizeHandler);
}

const createDialog = ref(false);
const createVideo = ref(null);
const capturing = reactive({ videoStream: null, mediaRecorder: null, audioChunks: [] });
const newItem = reactive({
  img: null,
  name: '',
  birthdate: '',
  crimeCategory: '',
  description: '',
  voiceClip: null,
});

function openCreateDialog() {
  newItem.img = null;
  newItem.voiceClip = null;
  newItem.name = '';
  newItem.birthdate = '';
  newItem.crimeCategory = '';
  newItem.description = '';
  createDialog.value = true;
  nextTick(() => startCamera(createVideo.value));
  setDialogTopOffset();
  window.addEventListener('resize', resizeHandler);
}

function closeCreateDialog() {
  stopCamera();
  stopRecording();
  createDialog.value = false;
  window.removeEventListener('resize', resizeHandler);
}

function setDialogTopOffset() {
  const header = document.querySelector('.header-row');
  const h = header ? Math.round(header.getBoundingClientRect().height) : 0;
  document.documentElement.style.setProperty('--dialog-top-offset', `${h + 12}px`);
}

function resizeHandler() {
  setDialogTopOffset();
}

async function startCamera(videoEl) {
  if (!videoEl) videoEl = createVideo.value;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' },
    });
    capturing.videoStream = stream;
    if (videoEl && 'srcObject' in videoEl) videoEl.srcObject = stream;
    await videoEl.play().catch(() => {});
  } catch (err) {
    console.warn('Camera not available', err);
  }
}

function stopCamera() {
  if (capturing.videoStream) {
    capturing.videoStream.getTracks().forEach((t) => t.stop());
    capturing.videoStream = null;
  }
}

function takePhoto(videoEl) {
  if (!videoEl) videoEl = createVideo.value;
  if (!videoEl) return;
  const canvas = document.createElement('canvas');
  canvas.width = videoEl.videoWidth || 640;
  canvas.height = videoEl.videoHeight || 480;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
  newItem.img = canvas.toDataURL('image/png');
  stopCamera();
}

async function startRecording() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    capturing.mediaRecorder = new MediaRecorder(stream);
    capturing.audioChunks = [];
    capturing.mediaRecorder.ondataavailable = (e) => capturing.audioChunks.push(e.data);
    capturing.mediaRecorder.start();
  } catch (err) {
    console.warn('Microphone not available', err);
  }
}

function stopRecording() {
  if (!capturing.mediaRecorder) return;
  const mr = capturing.mediaRecorder;
  if (mr.state !== 'inactive') mr.stop();
  mr.onstop = () => {
    const blob = new Blob(capturing.audioChunks, { type: 'audio/webm' });
    if (newItem.voiceClip) URL.revokeObjectURL(newItem.voiceClip);
    newItem.voiceClip = URL.createObjectURL(blob);
    try {
      mr.stream && mr.stream.getTracks().forEach((t) => t.stop());
    } catch (e) {}
    capturing.mediaRecorder = null;
    capturing.audioChunks = [];
  };
}

function saveNewItem() {
  const itemToPush = {
    img: newItem.img || '/images/criminals/bubu.png',
    name: newItem.name || 'Unnamed',
    birthdate: newItem.birthdate || '',
    crimeCategory: newItem.crimeCategory || 'Unknown',
    description: newItem.description || '',
    voiceClip: newItem.voiceClip || null,
  };
  items.value.push(itemToPush);
  closeCreateDialog();
}

onBeforeUnmount(() => {
  stopCamera();
  stopRecording();
  window.removeEventListener('resize', resizeHandler);
});
</script>

<template>
  <div class="home-wrapper q-pa-md">
    <div class="header-row row justify-center q-mb-md bg-primary">
      <span class="text-h4 PageHeadTitle">CRIMINALS ON THE RUN</span>
    </div>

    <div class="cards-grid">
      <div
        class="card"
        v-for="(item, idx) in items"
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

      <div class="card create-card" @click="openCreateDialog" role="button" tabindex="0">
        <div class="card-media create-media">
          <div class="create-plus">＋</div>
        </div>
        <div class="card-body bg-accent">
          <div class="card-title">Create</div>
          <div class="card-desc">Add new entry (photo + voice)</div>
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

    <div v-if="createDialog" class="dialog-overlay" @click.self="closeCreateDialog">
      <div class="dialog bg-secondary">
        <button class="dialog-close" @click="closeCreateDialog" aria-label="Close dialog">×</button>
        <div class="dialog-inner">
          <div class="dialog-media">
            <div v-if="newItem.img">
              <img :src="newItem.img" alt="preview" />
            </div>
            <div v-else class="create-preview">
              <video ref="createVideo" autoplay playsinline muted></video>
            </div>
          </div>
          <div class="dialog-content">
            <div class="field">
              <button class="btn" @click.prevent="takePhoto()">Take photo</button>
              <button class="btn" @click.prevent="startCamera" v-if="!capturing.videoStream">
                Start camera
              </button>
            </div>

            <div class="field">
              <strong>Voice:</strong>
              <div>
                <button class="btn" @click.prevent="startRecording">Record</button>
                <button class="btn" @click.prevent="stopRecording">Stop</button>
              </div>
              <div v-if="newItem.voiceClip">
                <audio :src="newItem.voiceClip" controls preload="none"></audio>
              </div>
            </div>

            <div class="field"><strong>Name:</strong> <input v-model="newItem.name" /></div>
            <div class="field">
              <strong>Birthdate:</strong>
              <input v-model="newItem.birthdate" placeholder="dd-mm-yyyy" />
            </div>
            <div class="field">
              <strong>Category:</strong> <input v-model="newItem.crimeCategory" />
            </div>
            <div class="field">
              <strong>Description:</strong> <textarea v-model="newItem.description"></textarea>
            </div>

            <div class="field">
              <button class="btn primary" @click.prevent="saveNewItem">Save</button>
              <button class="btn" @click.prevent="closeCreateDialog">Cancel</button>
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
  padding: var(--dialog-top-offset, env(safe-area-inset-top, 20px)) env(safe-area-inset-right, 20px)
    env(safe-area-inset-bottom, 20px) env(safe-area-inset-left, 20px);
}
.dialog {
  background: #fff;
  max-width: 900px;
  width: 100%;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.25);
  position: relative;
  overflow: hidden;
  max-height: calc(100vh - 32px);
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
  overflow: auto;
  max-height: calc(100vh - 180px);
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

.create-card {
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
}
.create-media {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 180px;
}
.create-plus {
  font-size: 48px;
  color: #00c1ea;
}
.create-preview video {
  width: 260px;
  height: 260px;
  object-fit: cover;
  background: #000;
}
.btn {
  margin-right: 8px;
  padding: 6px 10px;
  border: 1px solid #ccc;
  background: #fff;
  cursor: pointer;
}
.btn.primary {
  background: #00c1ea;
  color: #fff;
  border: none;
}
.dialog-content input,
.dialog-content textarea {
  width: 100%;
  padding: 6px;
  border: 1px solid #ddd;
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

@media (orientation: landscape) {
  .dialog {
    max-width: calc(100% - 16px);
    width: calc(100% - 16px);
    max-height: calc(100vh - env(safe-area-inset-top, 16px) - env(safe-area-inset-bottom, 48px));
  }
  .dialog-inner {
    max-height: calc(100vh - 140px);
  }
}
</style>
