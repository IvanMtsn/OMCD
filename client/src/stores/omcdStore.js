import { defineStore } from 'pinia';
import { ref } from 'vue';
import axios from 'axios';

export const useOmcdStore = defineStore('omcdStore', () => {
  const criminals = ref([]);

  async function fetchCriminals() {
    try {
      const response = await axios.get('IchBrauchHierNochNenLink');
      criminals.value = response.data;
    } catch (error) {
      console.error('Error fetching criminals:', error);
    }
  }
  async function fetchCriminal(id) {
    try {
      const response = await axios.get(`IchBrauchHierNochNenLink/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error fetching criminal with id ${id}:`, error);
      return null;
    }
  }
  async function removeCriminal(id) {
    try {
      await axios.delete(`IchBrauchHierNochNenLink/${id}`);
      criminals.value = criminals.value.filter((criminal) => criminal.id !== id);
    } catch (error) {
      console.error(`Error removing criminal with id ${id}:`, error);
    }
  }

  return { criminals, fetchCriminals, fetchCriminal, removeCriminal };
});
