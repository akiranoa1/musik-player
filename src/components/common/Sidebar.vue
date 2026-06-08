<template>
  <aside
    class="w-64 bg-zinc-900 text-white p-5"
  >
    <ul class="space-y-4">

      <li>
        <router-link to="/">
          Home
        </router-link>
      </li>

      <li>
        <router-link to="/search">
          Search
        </router-link>
      </li>

      <li>
        <router-link to="/explore">
          Explore
        </router-link>
      </li>

      <li>
        <router-link to="/library">
          Library
        </router-link>
      </li>

      <li>
        <router-link to="/upload">
          Upload
        </router-link>
      </li>

      <li>
        <router-link to="/profile">
          Profile
        </router-link>
      </li>

    </ul>
  </aside>
</template>