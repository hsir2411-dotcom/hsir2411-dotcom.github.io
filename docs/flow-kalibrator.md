---
title: Flow Kalibrátor
---

# 🎛️ Flow Kalibrátor

Tento nástroj ti pomůže spočítat optimální průtok filamentu.

<script setup>
import { ref, computed } from 'vue'

const desiredWidth = ref(0.45)
const measuredWidth = ref(0.45)
const currentFlow = ref(100)

const newFlow = computed(() => {
  if (!measuredWidth.value || measuredWidth.value <= 0) return '0.0'
  return ((desiredWidth.value * currentFlow.value / 100) / measuredWidth.value * 100).toFixed(1)
})
</script>

<div style="max-width:600px; margin:30px auto; background:#1a1a1e; padding:30px; border-radius:16px;">
  
  <div style="margin-bottom:20px;">
    <label style="display:block; color:#aaa;">Požadovaná šířka stěny (mm)</label>
    <input type="number" step="0.01" v-model.number="desiredWidth" 
           style="width:100%; padding:10px; background:#0d0d0f; border:1px solid #2a2a2e; border-radius:8px; color:#fff;" />
  </div>

  <div style="margin-bottom:20px;">
    <label style="display:block; color:#aaa;">Naměřená šířka stěny (mm)</label>
    <input type="number" step="0.01" v-model.number="measuredWidth" 
           style="width:100%; padding:10px; background:#0d0d0f; border:1px solid #2a2a2e; border-radius:8px; color:#fff;" />
  </div>

  <div style="margin-bottom:20px;">
    <label style="display:block; color:#aaa;">Aktuální Flow (%)</label>
    <input type="number" step="1" v-model.number="currentFlow" 
           style="width:100%; padding:10px; background:#0d0d0f; border:1px solid #2a2a2e; border-radius:8px; color:#fff;" />
  </div>

  <div style="background:#0d0d0f; padding:20px; border-radius:12px; text-align:center;">
    <p style="color:#aaa;">Nový optimální Flow</p>
    <p style="font-size:2.5rem; font-weight:700; color:#3eaf7c;">{{ newFlow }} %</p>
  </div>
</div>
