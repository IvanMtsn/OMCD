import { defineStore } from 'pinia';
import { ref } from 'vue';
import axios from 'axios';
import { get, set, del } from 'idb-keyval';

export const useOmcdStore = defineStore('omcdStore', () => {
  const criminals = ref([]);

  async function fetchCriminals() {
    const cached = await get('criminals');
    if (cached && cached.length > 0) {
      criminals.value = cached;
    }
    try {
      const response = await axios.get('http://localhost:3000/criminals');
      criminals.value = response.data;
      await set('criminals', response.data);
    } catch (error) {
      console.warn('Offline mode', error.message);
    }
  }
  async function addCriminal(img, name, birthyear, crimecategory, description, voiceclip) {
    try {
      const response = await axios.post('http://localhost:3000/criminals/add', {
        img,
        name,
        birthyear,
        crimecategory,
        description,
        voiceclip,
      });
      criminals.value.push(response.data);
      await set('criminals', criminals.value);
    } catch (error) {
      console.error('Error adding criminal:', error);
    }
  }
  async function removeCriminal(id) {
    try {
      await axios.delete(`http://localhost:3000/criminals/${id}`);
      criminals.value = criminals.value.filter((c) => c.pid !== id);
      await set('criminals', criminals.value);
    } catch (error) {
      console.error(`Error removing criminal with id ${id}:`, error);
    }
  }

  return { criminals, fetchCriminals, removeCriminal, addCriminal };
});
