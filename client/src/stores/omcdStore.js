import { defineStore } from 'pinia';
import { ref } from 'vue';
import axios from 'axios';

export const useOmcdStore = defineStore('omcdStore', () => {
  const criminals = ref([]);

  async function fetchCriminals() {
    try {
      const response = await axios.get('http://localhost:3000/criminals');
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
      fetchCriminals();
    } catch (error) {
      console.error('Error adding criminal:', error);
    }
  }
  async function removeCriminal(id) {
    try {
      await axios.delete(`http://localhost:3000/criminals/${id}`);
      criminals.value = criminals.value.filter((criminal) => criminal.pid !== id);
    } catch (error) {
      console.error(`Error removing criminal with id ${id}:`, error);
    }
  }

  return { criminals, fetchCriminals, fetchCriminal, removeCriminal, addCriminal };
});
