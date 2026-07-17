<template>
  <div class="printer-catalog">
    <h2>🖨️ Srovnávač tiskáren</h2>
    
    <div class="printer-grid">
      <div v-for="p in printers" :key="p.id" class="printer-card">
        <h3>{{ p.brand }} {{ p.model }}</h3>
        <p class="price">{{ p.price }} {{ p.currency }}</p>
        <p>📐 {{ p.buildVolume.x }}×{{ p.buildVolume.y }}×{{ p.buildVolume.z }}</p>
        <p>⚡ {{ p.printSpeed }} mm/s</p>
        <div class="tags">
          <span v-if="p.enclosure">📦 Uzavřená</span>
          <span v-if="p.autoBedLeveling">📏 Auto leveling</span>
          <span v-if="p.wifi">📶 Wi-Fi</span>
        </div>
        <a :href="p.officialLink" target="_blank" class="btn">🔗 Oficiální stránka</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { printers } from './printersData.js'
</script>

<style scoped>
.printer-catalog {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}
.printer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}
.printer-card {
  background: #1a1a1e;
  border: 1px solid #2a2a2e;
  border-radius: 12px;
  padding: 20px;
}
.printer-card h3 {
  margin: 0 0 4px 0;
}
.price {
  font-size: 1.4rem;
  color: #3eaf7c;
  font-weight: 700;
}
.tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin: 10px 0;
}
.tags span {
  background: #2a2a2e;
  padding: 2px 10px;
  border-radius: 12px;
  font-size: 0.75rem;
}
.btn {
  display: inline-block;
  background: #3eaf7c;
  color: white;
  padding: 8px 16px;
  border-radius: 6px;
  text-decoration: none;
}
</style>
