<script setup>
import { ref, onMounted } from 'vue';
import { Users } from './api/github.js';

// Pastikan kedua variabel ini didefinisikan di sini
const user = ref(null);
const inputUsername = ref('octocat'); 

// Fungsi untuk mengambil data dari API berdasarkan input
const fetchUser = async () => {
    if (!inputUsername.value.trim()) return;
    
    user.value = await Users(inputUsername.value);
    console.log(user.value?.login);
};

// Panggil saat komponen pertama kali dimuat
onMounted(async () => {
    await fetchUser();
});
</script>

<template>
    <div>
        <input 
            v-model="inputUsername" 
            type="text" 
            placeholder="Masukkan username GitHub"
            @keyup.enter="fetchUser"
        />
        <button @click="fetchUser">Cari</button>

        <hr />

        <div v-if="user">
            <img :src="user.avatar_url" alt="Avatar" width="150" style="border-radius: 50%;" />

            <h1>{{ user.name || user.login }}</h1>
            <p v-if="user.bio"><em>{{ user.bio }}</em></p>

            <hr />

            <ul>
                <li><strong>Followers:</strong> {{ user.followers }}</li>
                <li><strong>Following:</strong> {{ user.following }}</li>
                <li><strong>Public Repos:</strong> {{ user.public_repos }}</li>
            </ul>
        </div>
        
        <p v-else>Masukkan username untuk melihat profil Github.</p>
    </div>
</template>