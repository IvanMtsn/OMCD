<script setup>
import { useOmcdStore } from '../stores/omcdStore';
import { ref } from 'vue';

const columns = ref([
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
]);

const omcdStore = useOmcdStore();
</script>
<template>
  <div class="row justify-center q-mt-md"><span class="text-h4">About</span></div>
</template>
