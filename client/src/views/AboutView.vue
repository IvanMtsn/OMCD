<script setup>
console.log('Ivan Matosin');
</script>
<template>
  <div class="container bg-info justify-center">
    <div class="row justify-center q-mt-md"><h3 class="about-title">ABOUT OMCD</h3></div>

    <div class="row justify-center q-mt-md">
      <div>
        <p class="about-desc">
          This is the Official Marsian Criminal Database (OMCD), maintained by...Ivan Matosin?
        </p>
        <p class="about-desc">Implemented by Ivan Matosin</p>
        <p>All images of people are AI generated.</p>
      </div>
    </div>

    <div class="row justify-center q-mt-md">@HTL Wien West, 2025</div>
  </div>
</template>

<style scoped>
.about-title {
  font-family: 'Orbitron', sans-serif;
  font-weight: 800;
  letter-spacing: 0.6px;
}
.about-desc {
  font-family: 'Orbitron', sans-serif;
  font-size: medium;
  font-weight: 400;
  margin: 0 auto;
  letter-spacing: 1.1px;
}
.about-title,
.about-desc,
.row.justify-center {
  text-align: center;
}
.container {
  padding: 2rem;
  margin: 1rem auto;
  max-width: 75%;
  align-items: center;
}
</style>
